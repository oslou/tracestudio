import express from 'express';
import dns from 'node:dns/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APP_VERSION = '2.5.1';
const APP_UPDATED = '18.12.2026';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.get('/api/version', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ version: APP_VERSION, updated: APP_UPDATED });
});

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
  haeuser: ['./src/assets/images/cat_haeuser_manga_1797516376591.jpg'],
  natur: ['./src/assets/images/cat_natur_manga_1797516376380.jpg'],
  'suesse-tiere': ['./src/assets/images/cat_suesse_tiere_manga_1797516376688.jpg'],
  lernen: ['./src/assets/images/cat_lernen_manga_1797516377088.jpg']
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

const MUSIC_GENRE_MAP = {
  rock: {
    label: 'Rockmusik',
    tag: 'rock song',
    pattern: /rock|metal|punk|alternative|grunge|indie|linkin park|queen|ac\/dc|rammstein|nirvana|metallica|avril lavigne/i,
    seeds: ['Linkin Park official audio', 'Queen greatest hits song', 'AC/DC official audio', 'Rammstein official video', 'Nirvana official audio']
  },
  pop: {
    label: 'Pop & Charts',
    tag: 'pop official song',
    pattern: /pop|charts|taylor swift|billie eilish|dua lipa|ed sheeran|weeknd|bruno mars|harry styles/i,
    seeds: ['Taylor Swift official music song', 'Billie Eilish official audio', 'Dua Lipa official music', 'Ed Sheeran official audio', 'The Weeknd official audio']
  },
  hiphop: {
    label: 'Hip-Hop & Rap',
    tag: 'hip hop rap song',
    pattern: /hip-hop|hip hop|rap|apache|eminem|cro|kendrick|sido|drake/i,
    seeds: ['Apache 207 official video', 'Eminem official audio', 'CRO official music', 'Kendrick Lamar official audio', 'Sido official video']
  },
  anime: {
    label: 'Anime & Manga OST',
    tag: 'anime ost theme',
    pattern: /anime|manga|ost|opening|theme|dragon ball|naruto|one piece|demon slayer|ghibli|hisaishi/i,
    seeds: ['Dragon Ball Z opening theme full', 'Naruto Shippuden opening theme full', 'One Piece opening theme full', 'Demon Slayer opening theme full', 'Joe Hisaishi Studio Ghibli music']
  },
  lofi: {
    label: 'Lo-Fi & Chill',
    tag: 'lofi chill beats',
    pattern: /lofi|lo-fi|chill|beats|nujabes|chillhop|kupla|jinsang|study|relax/i,
    seeds: ['Lofi Girl chill beats', 'Nujabes lofi hip hop full', 'Chillhop music lofi beats', 'Kupla lofi chill', 'Jinsang lofi beats']
  },
  klassik: {
    label: 'Klassik & Klavier',
    tag: 'classical piano',
    pattern: /classic|klassik|piano|klavier|einaudi|yiruma|zimmer|mozart|beethoven|sonata/i,
    seeds: ['Ludovico Einaudi piano full', 'Yiruma river flows in you', 'Hans Zimmer soundtrack full', 'Mozart classical piano full', 'Beethoven moonlight sonata full']
  },
  deutsch: {
    label: 'Deutschpop & Schlager',
    tag: 'deutsch musik',
    pattern: /deutsch|schlager|ayliva|forster|helene|grönemeyer|lea|silbermond/i,
    seeds: ['AYLIVA official video', 'Mark Forster official video', 'Helene Fischer official', 'Herbert Grönemeyer official', 'LEA official video']
  },
  elektro: {
    label: 'Elektro & Dance',
    tag: 'electronic dance music',
    pattern: /dance|electronic|elektro|house|edm|avicii|guetta|daft punk|calvin harris|robin schulz|gigi d'agostino|dagostino/i,
    seeds: ['Avicii official video', 'David Guetta official audio', 'Daft Punk official audio', 'Calvin Harris official video', 'Robin Schulz official video']
  }
};

function parseDurationToSeconds(text) {
  if (!text || /live/i.test(text)) return 0;
  const parts = String(text).trim().split(':').map(Number);
  if (parts.some(n => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

function cleanChannelName(raw) {
  return (raw || 'YouTube Music')
    .replace(/\s*-\s*Topic$/i, '')
    .replace(/\s*VEVO$/i, '')
    .trim()
    .slice(0, 80);
}

const NON_MUSIC_NOISE = /\b(reaction|interview|unboxing|podcast|news|trailer|gameplay|walkthrough|review|drama|gossip|tiktok\s*compilation|shorts)\b/i;
const MUSIC_SIGNALS = /\b(official|audio|music|song|lyrics|theme|ost|remix|live|concert|lofi|lo-fi|beats|piano|chill|album|full|mix|radio)\b/i;

async function searchYouTubeMusic(query, limit = 16) {
  try {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'de-DE,de;q=0.9,en;q=0.8'
      },
      signal: AbortSignal.timeout(7000)
    });
    if (!res.ok) return [];
    const html = await res.text();
    const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
    if (!match?.[1]) return [];
    const data = JSON.parse(match[1]);
    const contents = data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];
    const out = [];
    for (const sec of contents) {
      for (const item of sec?.itemSectionRenderer?.contents || []) {
        const v = item.videoRenderer;
        if (!v?.videoId) continue;
        const navUrl = v.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url || '';
        if (navUrl.includes('/shorts/')) continue;
        const title = (v.title?.runs?.map(r => r.text).join('') || '').trim();
        const channelRaw = v.ownerText?.runs?.map(r => r.text).join('') || '';
        if (!title) continue;
        if (NON_MUSIC_NOISE.test(title) && !MUSIC_SIGNALS.test(title)) continue;
        const lengthText = (v.lengthText?.simpleText || '').trim();
        const durationSec = parseDurationToSeconds(lengthText);
        if (lengthText && durationSec > 0 && durationSec < 45) continue;
        out.push({
          id: `yt-${v.videoId}`,
          videoId: v.videoId,
          title: title.slice(0, 130),
          artist: cleanChannelName(channelRaw),
          duration: lengthText || 'LIVE',
          durationSec,
          coverUrl: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
          source: 'Volle Länge'
        });
        if (out.length >= limit) return out;
      }
    }
    return out;
  } catch {
    return [];
  }
}

async function filterEmbeddableTracks(tracks, maxKeep = 28) {
  const candidates = tracks.slice(0, Math.min(tracks.length, 36));
  const checked = await Promise.all(
    candidates.map(async track => {
      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${track.videoId}`)}&format=json`,
          { signal: AbortSignal.timeout(2600) }
        );
        return res.ok ? track : null;
      } catch {
        return null;
      }
    })
  );
  const verified = checked.filter(Boolean);
  return (verified.length ? verified : candidates).slice(0, maxKeep);
}

function dedupeMusicTracks(list) {
  const seenIds = new Set();
  const seenTitles = new Set();
  const out = [];
  for (const t of list) {
    if (!t?.videoId || seenIds.has(t.videoId)) continue;
    const normTitle = t.title.toLowerCase().replace(/[\(\[\{].*?[\)\]\}]/g, '').replace(/[^a-z0-9äöüß]+/g, ' ').trim();
    if (normTitle && seenTitles.has(normTitle)) continue;
    seenIds.add(t.videoId);
    if (normTitle) seenTitles.add(normTitle);
    out.push(t);
  }
  return out;
}

app.get('/api/music-search', async (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const genreId = typeof req.query.genre === 'string' ? req.query.genre.trim() : '';
  const genreCfg = MUSIC_GENRE_MAP[genreId] || null;

  if (rawQuery.length > 120) {
    return res.status(400).json({ error: 'Suchbegriff zu lang.', tracks: [] });
  }
  if (!rawQuery && !genreCfg) {
    return res.status(400).json({ error: 'Bitte Suchbegriff oder Musikrichtung wählen.', tracks: [] });
  }

  try {
    let rawList = [];
    if (!rawQuery && genreCfg) {
      const batches = await Promise.all(genreCfg.seeds.map(seed => searchYouTubeMusic(seed, 6)));
      const maxLen = Math.max(...batches.map(b => b.length), 0);
      for (let i = 0; i < maxLen; i++) {
        for (const b of batches) {
          if (b[i]) rawList.push(b[i]);
        }
      }
      rawList = dedupeMusicTracks(rawList);
    } else {
      const isPlaylistQuery = /\b(playlist|mix|compilation|greatest\s*hits)\b/i.test(rawQuery);
      const hasMusicHint = /\b(song|lied|music|musik|audio|lyrics|ost|album|beats|lofi|piano|live|remix|playlist|mix|compilation)\b/i.test(rawQuery);
      const primaryQuery = hasMusicHint ? rawQuery : `${rawQuery} ${genreCfg ? genreCfg.tag : 'official audio song'}`;
      const secondaryQuery = isPlaylistQuery
        ? `${rawQuery.replace(/\b(playlist|mix|full)\b/gi, ' ').replace(/\s+/g, ' ').trim()} greatest hits best songs playlist`
        : `${rawQuery} lyrics audio`;
      const [primary, exact] = await Promise.all([
        searchYouTubeMusic(primaryQuery, 20),
        searchYouTubeMusic(secondaryQuery, 14)
      ]);
      rawList = dedupeMusicTracks([...primary, ...exact]);
      if (genreCfg) {
        const qLower = rawQuery.toLowerCase();
        rawList.sort((a, b) => {
          const textA = `${a.title} ${a.artist}`.toLowerCase();
          const textB = `${b.title} ${b.artist}`.toLowerCase();
          const aExact = textA.includes(qLower) ? 2 : 0;
          const bExact = textB.includes(qLower) ? 2 : 0;
          const aGenre = genreCfg.pattern.test(textA) ? 1 : 0;
          const bGenre = genreCfg.pattern.test(textB) ? 1 : 0;
          return (bExact + bGenre) - (aExact + aGenre);
        });
      }
    }
    const tracks = await filterEmbeddableTracks(rawList, 28);
    res.json({ query: rawQuery, genre: genreId, tracks });
  } catch {
    res.status(502).json({ error: 'Musik-Suche vorübergehend nicht erreichbar.', tracks: [] });
  }
});

app.get('/api/audiobook-search', async (req, res) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!rawQuery || rawQuery.length > 140) {
    return res.status(400).json({ error: 'Bitte gib einen gültigen Suchbegriff ein.', tracks: [] });
  }
  try {
    const hasHint = /\b(hörspiel|hörbuch|podcast|audiobook|folge|komplett|teil|chapter|kapitel)\b/i.test(rawQuery);
    const primaryQuery = hasHint ? rawQuery : `${rawQuery} hörspiel hörbuch podcast deutsch`;
    const secondaryQuery = /\bpodcast\b/i.test(rawQuery)
      ? `${rawQuery} ganze folge deutsch`
      : `${rawQuery} hörspiel komplett deutsch`;
    const [primary, secondary] = await Promise.all([
      searchYouTubeMusic(primaryQuery, 20),
      searchYouTubeMusic(secondaryQuery, 12)
    ]);
    const combined = dedupeMusicTracks([...primary, ...secondary]);
    if (/\b(rufus\s*beck|komplett|ganz|voll|unabridged)\b/i.test(rawQuery)) {
      combined.sort((a, b) => {
        const score = t => {
          const txt = `${t.title} ${t.artist}`.toLowerCase();
          let s = 0;
          if (/rufus\s*beck/.test(txt)) s += 4;
          if (/(komplett|ganz|voll|alle\s*teile|full)/.test(txt)) s += 2;
          if (t.durationSec >= 3600) s += 3;
          else if (t.durationSec >= 1800) s += 1;
          return s;
        };
        return score(b) - score(a);
      });
    }
    const tracks = await filterEmbeddableTracks(combined, 26);
    res.json({ query: rawQuery, tracks });
  } catch {
    res.status(502).json({ error: 'Hörspiel-Suche vorübergehend nicht erreichbar.', tracks: [] });
  }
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

app.get('/audiobooks.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'audiobooks.js'));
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
