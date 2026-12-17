import express from 'express';
import dns from 'node:dns/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15';

function isPrivateOrReservedIp(ip) {
  if (!ip) return true;
  if (ip.startsWith('::ffff:')) {
    return isPrivateOrReservedIp(ip.slice(7));
  }
  const version = net.isIP(ip);
  if (version === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some(n => Number.isNaN(n) || n < 0 || n > 255)) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a >= 224) return true;
    return false;
  }
  if (version === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) return true;
    if (lower.startsWith('ff')) return true;
    return false;
  }
  return true;
}

async function assertSafePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL');
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Unsupported protocol');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Credentials in URL not allowed');
  }
  const hostname = parsed.hostname.replace(/^\[|\]$/g, '');
  if (!hostname || hostname === 'localhost' || hostname.endsWith('.local')) {
    throw new Error('Blocked hostname');
  }
  if (net.isIP(hostname)) {
    if (isPrivateOrReservedIp(hostname)) throw new Error('Blocked IP');
    return parsed;
  }
  const records = await dns.lookup(hostname, { all: true });
  if (!records.length || records.some(r => isPrivateOrReservedIp(r.address))) {
    throw new Error('Blocked resolved IP');
  }
  return parsed;
}

function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || value.length > 1500) return false;
  try {
    const u = new URL(value);
    return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password;
  } catch {
    return false;
  }
}

const BLOCKED_RESULT_PATTERN = /(pencil|pencils|buntstift|holzstift|stifte|markers|crayon|crayons|hand-drawing|speed-drawing|ytimg\.com|youtube\.com|shutterstock|istockphoto|dreamstime|alamy|123rf|depositphotos|etsy\.com|wallpaper|mockup|t-shirt|hoodie|deviantart|amazon\.com|drawinghowtodraw|pagestocoloring)/i;

async function searchDuckDuckGoImages(query, offset = 0, drawingMode = true) {
  const pageRes = await fetch(`https://duckduckgo.com/?q=${encodeURIComponent(query)}`, {
    headers: { 'User-Agent': BROWSER_UA, 'Accept-Language': 'de-DE,de;q=0.9,en;q=0.8' },
    signal: AbortSignal.timeout(7000)
  });
  if (!pageRes.ok) throw new Error(`DDG page ${pageRes.status}`);
  const html = await pageRes.text();
  const vqdMatch = html.match(/vqd=["']?([^"'&]+)/);
  if (!vqdMatch?.[1]) throw new Error('Missing vqd token');

  const safeOffset = Math.max(0, Math.min(200, Number(offset) || 0));
  const filterParam = drawingMode ? ',,,,linedrawing,' : ',,,,,';
  const fetchBatch = async (fVal) => {
    const apiUrl = `https://duckduckgo.com/i.js?l=de-de&o=json&q=${encodeURIComponent(query)}&vqd=${encodeURIComponent(vqdMatch[1])}&f=${encodeURIComponent(fVal)}&p=1&s=${safeOffset}`;
    const apiRes = await fetch(apiUrl, {
      headers: {
        'User-Agent': BROWSER_UA,
        'Referer': 'https://duckduckgo.com/',
        'Accept': 'application/json'
      },
      signal: AbortSignal.timeout(7000)
    });
    if (!apiRes.ok) throw new Error(`DDG i.js ${apiRes.status}`);
    const data = await apiRes.json();
    const list = Array.isArray(data?.results) ? data.results : [];
    return list
      .filter(item => isSafeHttpUrl(item.image) && isSafeHttpUrl(item.thumbnail || item.image))
      .filter(item => {
        if (!drawingMode) return true;
        const text = `${item.title || ''} ${item.image || ''}`;
        return !BLOCKED_RESULT_PATTERN.test(text);
      })
      .slice(0, 30)
      .map(item => ({
        title: typeof item.title === 'string' ? item.title.slice(0, 120) : query,
        imageUrl: item.image,
        thumbUrl: item.thumbnail || item.image,
        source: typeof item.source === 'string' ? item.source.slice(0, 60) : 'Websuche'
      }));
  };

  let results = await fetchBatch(filterParam);
  if (drawingMode && !results.length) {
    results = await fetchBatch(',,,Monochrome,,');
  }
  return results;
}

async function searchOpenverseImages(query, offset = 0) {
  const page = Math.floor((Number(offset) || 0) / 20) + 1;
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=24&page=${page}&mature=false`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'TraceStudio/1.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`Openverse ${res.status}`);
  const data = await res.json();
  const list = Array.isArray(data?.results) ? data.results : [];
  return list
    .filter(item => isSafeHttpUrl(item.url) && isSafeHttpUrl(item.thumbnail || item.url))
    .slice(0, 24)
    .map(item => ({
      title: typeof item.title === 'string' ? item.title.slice(0, 120) : query,
      imageUrl: item.url,
      thumbUrl: item.thumbnail || item.url,
      source: 'Openverse'
    }));
}

app.get('/api/search', async (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!rawQuery || rawQuery.length > 120) {
    return res.status(400).json({ error: 'Bitte gib einen gültigen Suchbegriff ein.', results: [] });
  }
  const offset = Math.max(0, Math.min(200, Number(req.query.offset) || 0));
  const drawingMode = req.query.mode !== 'all';
  const hasDrawHint = /\b(malvorlage|ausmalbild|line\s*art|coloring\s*page|vorlage)\b/i.test(rawQuery);
  const effectiveQuery = drawingMode
    ? `${hasDrawHint ? rawQuery : `${rawQuery} malvorlage line art`} -stifte -buntstifte -bleistifte -hand -hände -pencil -pencils -markers -desk`
    : rawQuery;

  try {
    let results = await searchDuckDuckGoImages(effectiveQuery, offset, drawingMode);
    if (!results.length) {
      results = await searchOpenverseImages(rawQuery, offset);
    }
    res.json({ query: rawQuery, effectiveQuery, offset, results });
  } catch (err) {
    try {
      const fallback = await searchOpenverseImages(rawQuery, offset);
      res.json({ query: rawQuery, effectiveQuery, offset, results: fallback });
    } catch {
      res.status(502).json({ error: 'Web-Suche vorübergehend nicht erreichbar.', results: [] });
    }
  }
});

const STATIC_CATEGORY_THUMBS = {
  haeuser: ['/src/assets/images/cat_haeuser_manga_1797516376591.jpg'],
  natur: ['/src/assets/images/cat_natur_manga_1797516376380.jpg'],
  'suesse-tiere': ['/src/assets/images/cat_suesse_tiere_manga_1797516376688.jpg'],
  lernen: ['/src/assets/images/cat_lernen_manga_1797516377088.jpg']
};

const CATEGORY_THUMB_CONFIG = {
  manga: [
    'dragon ball goku coloring page line art',
    'naruto uzumaki coloring page line art',
    'one piece monkey d luffy coloring page line art',
    'demon slayer tanjiro coloring page line art'
  ],
  tiere: ['anime wolf manga line art coloring page'],
  fantasie: ['anime dragon warrior sword line art coloring page'],
  landschaften: ['japanese anime landscape temple torii line art coloring page'],
  zimmer: ['anime manga dragon hero poster line art coloring page']
};

let categoryThumbsCache = { data: null, expiresAt: 0, pending: null };

async function fetchSingleThumb(rawQuery) {
  const effectiveQuery = `${rawQuery} -stifte -buntstifte -bleistifte -hand -hände -pencil -pencils -markers -desk`;
  try {
    const results = await searchDuckDuckGoImages(effectiveQuery, 0, true);
    const pick = results[0];
    if (!pick) return null;
    return `/api/image-proxy?url=${encodeURIComponent(pick.thumbUrl || pick.imageUrl)}`;
  } catch {
    return null;
  }
}

async function getCategoryThumbs() {
  const now = Date.now();
  if (categoryThumbsCache.data && now < categoryThumbsCache.expiresAt) {
    return categoryThumbsCache.data;
  }
  if (categoryThumbsCache.pending) {
    return categoryThumbsCache.pending;
  }
  categoryThumbsCache.pending = (async () => {
    const out = { ...STATIC_CATEGORY_THUMBS };
    const entries = Object.entries(CATEGORY_THUMB_CONFIG);
    await Promise.all(
      entries.map(async ([catId, queries]) => {
        const urls = await Promise.all(queries.map(q => fetchSingleThumb(q)));
        out[catId] = urls.filter(Boolean);
      })
    );
    const allPopulated = entries.every(([catId]) => Array.isArray(out[catId]) && out[catId].length > 0);
    if (allPopulated) {
      categoryThumbsCache.data = out;
      categoryThumbsCache.expiresAt = Date.now() + 6 * 60 * 60 * 1000;
    }
    categoryThumbsCache.pending = null;
    return out;
  })().catch(() => {
    categoryThumbsCache.pending = null;
    return { ...STATIC_CATEGORY_THUMBS };
  });
  return categoryThumbsCache.pending;
}

app.get('/api/category-thumbs', async (_req, res) => {
  const thumbs = await getCategoryThumbs();
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.json({ thumbs });
});

app.get('/api/image-proxy', async (req, res) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
  if (!rawUrl || rawUrl.length > 1500) {
    return res.status(400).send('Invalid url');
  }

  try {
    let currentUrl = rawUrl;
    let upstream = null;
    for (let hops = 0; hops < 3; hops++) {
      const safeParsed = await assertSafePublicUrl(currentUrl);
      upstream = await fetch(safeParsed.toString(), {
        headers: { 'User-Agent': BROWSER_UA, 'Accept': 'image/*,*/*;q=0.8' },
        redirect: 'manual',
        signal: AbortSignal.timeout(8000)
      });
      if (upstream.status >= 300 && upstream.status < 400) {
        const loc = upstream.headers.get('location');
        if (!loc) throw new Error('Redirect without location');
        currentUrl = new URL(loc, safeParsed).toString();
        continue;
      }
      break;
    }

    if (!upstream || !upstream.ok) {
      return res.status(502).send('Upstream error');
    }

    const contentType = (upstream.headers.get('content-type') || '').toLowerCase().split(';')[0].trim();
    if (!contentType.startsWith('image/') || contentType === 'image/svg+xml') {
      return res.status(415).send('Unsupported image type');
    }

    const contentLength = Number(upstream.headers.get('content-length') || '0');
    if (contentLength > 8 * 1024 * 1024) {
      return res.status(413).send('Image too large');
    }

    const arrayBuf = await upstream.arrayBuffer();
    if (arrayBuf.byteLength > 8 * 1024 * 1024) {
      return res.status(413).send('Image too large');
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(Buffer.from(arrayBuf));
  } catch {
    res.status(400).send('Unable to load image');
  }
});

app.use('/src/assets/images', express.static(path.join(__dirname, 'src/assets/images'), { maxAge: '7d' }));

app.get('/manifest.json', (_req, res) => {
  res.sendFile(path.join(__dirname, 'manifest.json'));
});

app.get('/sw.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/templates.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'templates.js'));
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`TRACE — Zeichenstudio listening on http://${HOST}:${PORT}`);
  getCategoryThumbs().catch(() => {});
});
