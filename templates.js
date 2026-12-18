// TRACE — Zeichenstudio: Authentische Dragon-Ball-Manga- & Skizzen-Vorlagen (1.000 integrierte Motive)
// 112 + 8 * 111 = 1.000 Vorlagen

function svgDoc(inner, vb = '0 0 360 360') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="#14161a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

export function svgToDataUrl(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Authentische Zeichenstil-Variationen (Tusche, Power-Aura, Schraffur, Skizze) statt einfacher Clipart-Rahmen
const STYLE_VARIATIONS = [
  { id: 'ink', label: 'Tusche-Linie', wrap: s => s },
  {
    id: 'aura',
    label: 'Power-Aura',
    wrap: s => `<path d="M44 318c8-54 2-92-12-134 22 18 32 34 38 56 4-48 22-92 48-134-6 36-4 62 6 88 18-56 38-96 56-152 14 48 26 86 24 134 14-26 28-54 32-88 22 44 32 88 24 136 14-22 30-38 48-50-12 46-12 88 4 144" stroke="#14161a" stroke-width="2.4" stroke-dasharray="10 6" opacity=".78"/>${s}`
  },
  {
    id: 'speed',
    label: 'Speed-Lines',
    wrap: s => `<g stroke="#14161a" stroke-width="1.8" opacity=".65"><path d="M18 34l84 62M14 102l72 24M14 252l74-20M22 324l80-56M342 34l-84 62M346 102l-72 24M346 252l-74-20M338 324l-80-56M180 10v42M112 14l26 42M248 14l-26 42"/></g>${s}`
  },
  {
    id: 'hatch',
    label: 'Manga-Schraffur',
    wrap: s => `<g stroke="#14161a" stroke-width="1.5" opacity=".55"><path d="M26 296l28-28M38 308l34-34M52 318l36-36M292 42l32-18M298 58l36-20M304 74l34-18"/></g>${s}`
  },
  {
    id: 'bold',
    label: 'Kräftige Kontur',
    wrap: s => `<g stroke-width="5">${s}</g>`
  },
  {
    id: 'fine',
    label: 'Feine Skizze',
    wrap: s => `<g stroke-width="2.6">${s}</g>`
  },
  {
    id: 'zoom',
    label: 'Nahaufnahme',
    wrap: s => `<g transform="translate(-36 -32) scale(1.2)">${s}</g>`
  },
  {
    id: 'panel',
    label: 'Manga-Panel',
    wrap: s => `<path d="M20 28L334 18l8 318-324 10z" stroke-width="3.2"/>${s}`
  }
];

// 1. MANGA IN VERSCHIEDENEN STILEN (Dragon Ball, One Piece, Naruto, Demon Slayer, Jujutsu Kaisen, Sailor Moon -> 112)
const MANGA_MOTIFS = [
  {
    name: 'Dragon-Ball Kämpfer Porträt (Stachelhaar)',
    tags: 'dragonball dragon ball goku stachelhaar kämpfer manga porträt',
    svg: `<path d="M108 164L52 132l44-22-56-38 66 2-24-48 56 32 16-46 28 42 40-44-6 50 62-26-34 46 66 4-54 34 38 34-44 10" fill="#fff" stroke-width="4"/>
      <path d="M116 144l24-32 14 26 26-38 14 34 28-32 12 40" stroke-width="3"/>
      <path d="M118 166c0 46 26 84 62 96 36-12 62-50 62-96v-24l-24-22h-76l-24 22z" fill="#fff"/>
      <path d="M104 166c-12 2-18 16-14 30 4 12 14 18 26 14m140-44c12 2 18 16 14 30-4 12-14 18-26 14" fill="#fff"/>
      <path d="M126 164l42 12-6 18-34-4zm108 0l-42 12 6 18 34-4z" fill="#fff"/>
      <path d="M122 156l48 16m68-16l-48 16M166 154l8 12m20-12l-8 12" stroke-width="4.2"/>
      <ellipse cx="146" cy="179" rx="5.5" ry="7.5" fill="#14161a" stroke="none"/>
      <ellipse cx="214" cy="179" rx="5.5" ry="7.5" fill="#14161a" stroke="none"/>
      <path d="M178 188l-5 20 12 4m-24 22c14-4 28-4 40 2m-28 10h16"/>
      <path d="M142 252l-12 44m100-44l12 44M112 296l68 38 68-38M88 340l24-44m160 44l-24-44"/>
      <path d="M142 276l38 44 38-44M154 268c8 14 18 20 26 20s18-6 26-20"/>`
  },
  {
    name: 'Strohhut-Pirat (One-Piece-Stil)',
    tags: 'one piece ruffy luffy strohhut pirat manga',
    svg: `<ellipse cx="180" cy="108" rx="96" ry="24" fill="#fff"/>
      <path d="M126 104c4-36 26-54 54-54s50 18 54 54z" fill="#fff"/>
      <path d="M128 94h104" stroke-width="5"/>
      <path d="M132 126v54c0 36 22 62 48 70 26-8 48-34 48-70v-54" fill="#fff"/>
      <circle cx="158" cy="166" r="5" fill="#14161a" stroke="none"/><circle cx="202" cy="166" r="5" fill="#14161a" stroke="none"/>
      <path d="M148 184l14 8m-6-12l-2 10M150 202c18 18 42 18 60 0z" fill="#fff"/>
      <path d="M134 248l-28 92h148l-28-92z" fill="#fff"/>`
  },
  {
    name: 'Konoha-Ninja mit Stirnband (Naruto-Stil)',
    tags: 'naruto ninja stirnband fuchs manga',
    svg: `<path d="M108 134l-28-14 26-22-18-24 38 6 12-34 26 24 22-30 22 30 26-24 12 34 38-6-18 24 26 22-28 14" fill="#fff"/>
      <path d="M124 134h112v28H124z" fill="#fff"/>
      <rect x="148" y="139" width="64" height="18" rx="4" fill="#fff"/>
      <path d="M126 162v38c0 36 24 64 54 74 30-10 54-38 54-74v-38z" fill="#fff"/>
      <circle cx="154" cy="182" r="5" fill="#14161a" stroke="none"/><circle cx="206" cy="182" r="5" fill="#14161a" stroke="none"/>
      <path d="M134 202l16 4m-16 8l16 2m60-14l-16 4m16 8l-16 2M158 228c14 10 30 10 44 0"/>`
  },
  {
    name: 'Dämonenjäger mit Karo-Haori (Demon-Slayer-Stil)',
    tags: 'demon slayer tanjiro katana haori manga',
    svg: `<path d="M116 124c6-42 32-68 64-68s58 26 64 68l-16 20c-16-14-32-18-48-12-16-6-32-2-48 12z" fill="#fff"/>
      <path d="M128 132v48c0 34 22 60 52 70 30-10 52-36 52-70v-48z" fill="#fff"/>
      <path d="M138 158h24v18h-24zm60 0h24v18h-24z" fill="#fff"/>
      <circle cx="150" cy="167" r="4.5" fill="#14161a" stroke="none"/><circle cx="210" cy="167" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M132 104c10-6 18 0 18 10-8 4-16 2-18-10z"/>
      <path d="M112 246l-28 94h192l-28-94z" fill="#fff"/>
      <path d="M142 246v94m38-94v94m38-94v94M112 290h136"/>`
  },
  {
    name: 'Fluch-Magier mit Augenbinde (Gojo-Stil)',
    tags: 'jujutsu kaisen gojo augenbinde manga',
    svg: `<path d="M104 134l-24-22 32-14-14-34 38 10 14-38 30 28 30-28 14 38 38-10-14 34 32 14-24 22" fill="#fff"/>
      <path d="M126 134v58c0 38 24 66 54 76 30-10 54-38 54-76v-58z" fill="#fff"/>
      <rect x="122" y="148" width="116" height="34" rx="6" fill="#14161a"/>
      <path d="M178 196l-4 14 10 2m-22 22c14 8 26 6 36-2M128 268l-22 72h148l-22-72z" fill="#fff"/>`
  },
  {
    name: 'Mondkriegerin mit Zöpfen (Sailor-Moon-Stil)',
    tags: 'sailor moon anime mädchen zöpfe manga',
    svg: `<circle cx="118" cy="112" r="24" fill="#fff"/><circle cx="242" cy="112" r="24" fill="#fff"/>
      <path d="M108 134c-26 42-34 108-22 178m166-178c26 42 34 108 22 178"/>
      <circle cx="180" cy="156" r="52" fill="#fff"/>
      <path d="M174 128a10 10 0 1 0 12 0"/>
      <ellipse cx="158" cy="162" rx="9" ry="13" fill="#14161a" stroke="none"/><ellipse cx="202" cy="162" rx="9" ry="13" fill="#14161a" stroke="none"/>
      <circle cx="161" cy="156" r="3" fill="#fff" stroke="none"/><circle cx="205" cy="156" r="3" fill="#fff" stroke="none"/>
      <path d="M168 188c8 6 16 6 24 0M146 212l34 38 34-38 26 98H120z" fill="#fff"/>`
  },
  {
    name: 'Vegeta-Stil Prinzen-Porträt',
    tags: 'dragonball vegeta prinz stirn stolz manga',
    svg: `<path d="M108 176l-18-58 26-48 24-36 40-18 40 18 24 36 26 48-18 58" fill="#fff" stroke-width="4"/>
      <path d="M122 138l38 14 20 26 20-26 38-14c0-36-26-78-58-86-32 8-58 50-58 86z" fill="#fff"/>
      <path d="M122 138v48c0 38 24 68 58 78 34-10 58-40 58-78v-48" fill="#fff"/>
      <path d="M128 164l42 14m62-14l-42 14M132 174l32 10-4 12-26-4zm96 0l-32 10 4 12 26-4z"/>
      <circle cx="148" cy="184" r="4.5" fill="#14161a" stroke="none"/>
      <circle cx="212" cy="184" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M178 196l-4 16 10 3m-26 22c18 6 36 2 48-8"/>
      <path d="M104 282l34-24h84l34 24-18 58H122z" fill="#fff"/>
      <path d="M116 286l24 54m104-54l-24 54M144 266v36m72-36v36"/>`
  },
  {
    name: 'Dragon-Ball Kampfaugen (Nahaufnahme)',
    tags: 'dragonball augen blick intensiv manga',
    svg: `<path d="M34 114l112 36m180-36l-112 36" stroke-width="7"/>
      <path d="M46 138l100 22-12 42-76-8zm268 0l-100 22 12 42 76-8z" fill="#fff" stroke-width="4"/>
      <ellipse cx="98" cy="176" rx="14" ry="18" fill="#14161a" stroke="none"/>
      <ellipse cx="262" cy="176" rx="14" ry="18" fill="#14161a" stroke="none"/>
      <circle cx="104" cy="170" r="4" fill="#fff" stroke="none"/>
      <circle cx="268" cy="170" r="4" fill="#fff" stroke="none"/>
      <path d="M168 128l8 36m16-36l-8 36m-14 38l10 34 18-10" stroke-width="3.6"/>
      <path d="M44 224c28 10 56 12 82 4m190-4c-28 10-56 12-82 4" stroke-width="2.4"/>
      <path d="M132 268c28-10 68-10 96 0m-80 20h64" stroke-width="3.6"/>`
  },
  {
    name: 'Kleiner Kämpfer auf fliegender Wolke (Chibi)',
    tags: 'dragonball kid goku chibi wolke jindujun stab',
    svg: `<path d="M72 266c0-22 18-38 40-38 8 0 16 2 22 6 12-20 36-30 60-24 14-12 36-14 54-4 22-8 48 8 48 32 0 18-14 32-34 32H104c-18 0-32-12-32-32z" fill="#fff"/>
      <path d="M124 134l-32-16 24-16-22-24 36 4 6-26 24 22 22-22 8 26 32-6-16 26 26 12-28 16" fill="#fff"/>
      <circle cx="164" cy="128" r="38" fill="#fff"/>
      <circle cx="150" cy="130" r="5" fill="#14161a" stroke="none"/>
      <circle cx="178" cy="130" r="5" fill="#14161a" stroke="none"/>
      <path d="M156 146c6 6 14 6 20 0M136 168l-16 56h86l-16-56z" fill="#fff"/>
      <path d="M72 194l186-68" stroke-width="5"/>`
  },
  {
    name: 'Super-Saiyajin Power-Up Blick',
    tags: 'dragonball dragon ball super saiyajin aura kampf blick',
    svg: `<path d="M98 164L46 118l48-16-42-52 60 12-8-52 46 38 30-42 28 42 46-38-8 52 60-12-42 52 48 16-52 46" fill="#fff" stroke-width="4"/>
      <path d="M114 152l18-56 26 42 22-54 22 54 26-42 18 56" stroke-width="3"/>
      <path d="M122 154v48c0 40 26 70 58 80 32-10 58-40 58-80v-48z" fill="#fff"/>
      <path d="M130 168l38 14-4 14-32-4zm100 0l-38 14 4 14 32-4z" fill="#fff"/>
      <path d="M124 158l46 18m66-18l-46 18M172 156v16m16-16v16" stroke-width="4.4"/>
      <circle cx="148" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <circle cx="212" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M178 192l-4 18 10 4m-32 22h56l-10 18h-36z" fill="#fff"/>
      <path d="M158 242h44M132 274l-42 58m138-58l42 58M148 278l32 54 32-54"/>`
  },
  {
    name: 'Schwertkämpfer aus der Zukunft (Trunks-Stil)',
    tags: 'dragonball trunks schwert jacke manga',
    svg: `<path d="M226 52l46 28-88 148-34-20z" fill="#fff"/>
      <path d="M106 144c4-44 36-74 74-74s70 30 74 74l-14 28c-18-18-40-26-60-14-20-12-42-4-60 14z" fill="#fff"/>
      <path d="M126 144v48c0 38 24 66 54 76 30-10 54-38 54-76v-48" fill="#fff"/>
      <path d="M134 166l36 10m56-10l-36 10"/>
      <circle cx="152" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <circle cx="208" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M178 194l-4 16 10 2m-22 22h36"/>
      <path d="M108 268h144l16 74H92z" fill="#fff"/>
      <path d="M150 268v74m60-74v74M116 296h34m60 0h34"/>`
  },
  {
    name: 'Wunschdrache Shenlong mit Kugeln',
    tags: 'dragonball shenlong drache wünsche kugeln',
    svg: `<path d="M98 118c12-38 48-56 84-46l24-38-6 42 34-26-14 40c24 14 34 40 24 68l-28 24 22 18c-14 26-44 36-78 30" fill="#fff" stroke-width="3.8"/>
      <path d="M116 126l32 10m-38 14l26 8M78 164c-28 22-36 52-18 76m28-64c-18 16-24 38-10 56" stroke-width="3"/>
      <path d="M188 184c44 18 68 58 46 94-22 36-78 44-124 24-38-18-56-56-38-88" stroke-width="4.2"/>
      <circle cx="148" cy="248" r="24" fill="#fff"/>
      <circle cx="206" cy="262" r="22" fill="#fff"/>
      <circle cx="178" cy="296" r="20" fill="#fff"/>
      <path d="M148 238l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Kamehameha Energie-Pose',
    tags: 'dragonball dragon ball kamehameha energie pose angriff',
    svg: `<path d="M122 92l-38-18 28-14-26-26 42 4 4-30 28 24 26-24 6 32 38-8-20 28 36 10-38 18" fill="#fff"/>
      <path d="M130 92c0 34 20 60 44 66 24-6 44-32 44-66z" fill="#fff"/>
      <path d="M140 104l26 8m30-8l-26 8M156 128h28" stroke-width="3.6"/>
      <path d="M118 164l56 26 44-22 24 44-36 32-24-20-38 16-28 84-38-8 16-88z" fill="#fff"/>
      <circle cx="258" cy="212" r="34" fill="#fff" stroke-width="4"/>
      <path d="M258 164v96m-48-48h96m-82-34l68 68m0-68l-68 68" stroke-width="2.4"/>
      <path d="M214 204l28-12 8 22-28 14m-18-4l26 24-12 18-24-20" fill="#fff"/>`
  },
  {
    name: 'Namek-Krieger mit Umhang (Piccolo-Stil)',
    tags: 'dragonball piccolo namek umhang krieger',
    svg: `<path d="M124 94c0-28 24-46 56-46s56 18 56 46v22H124z" fill="#fff"/>
      <path d="M108 134l-38-14 36 32m146-18l38-14-36 32" fill="#fff"/>
      <path d="M132 116v58c0 34 22 60 48 68 26-8 48-34 48-68v-58z" fill="#fff"/>
      <path d="M140 144l32 12m48-12l-32 12"/>
      <circle cx="156" cy="160" r="4.5" fill="#14161a" stroke="none"/>
      <circle cx="204" cy="160" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M178 172l-4 18 8 2m-20 20h36M84 226l96 36 96-36 32 110H52z" fill="#fff"/>
      <path d="M112 246l-18 90m154-90l18 90"/>`
  },
  {
    name: 'Kampfkunst-Meister mit Schildkrötenpanzer',
    tags: 'dragonball meister roshi kampfkunst sonnenbrille',
    svg: `<circle cx="180" cy="112" r="46" fill="#fff"/>
      <rect x="142" y="102" width="32" height="20" rx="5" fill="#14161a"/>
      <rect x="186" y="102" width="32" height="20" rx="5" fill="#14161a"/>
      <path d="M174 110h12M140 134c18 14 62 14 80 0l-16 44h-48z" fill="#fff"/>
      <ellipse cx="180" cy="236" rx="74" ry="82" fill="#fff"/>
      <path d="M180 154l-42 38 16 58h52l16-58zM108 214l-26 68m170-68l26 68"/>`
  },
  {
    name: 'Dragon-Ball Energie-Tritt in der Luft',
    tags: 'dragonball kick kampf sprung action pose',
    svg: `<path d="M108 98l-28-14 20-12-16-20 28 4 6-22 18 18 18-18 6 22 28-4-16 20 20 12-28 14" fill="#fff"/>
      <circle cx="146" cy="96" r="28" fill="#fff"/>
      <path d="M138 124l-28 54 44 26 24-44z" fill="#fff"/>
      <path d="M154 198l122-48 16 26-126 56z" fill="#fff"/>
      <path d="M110 178l-46 58 26 16 38-52z" fill="#fff"/>
      <path d="M266 122l44-18m-36 36l48-16m-40 34l44-10" stroke-width="2.6"/>`
  },
  {
    name: 'Cyberspace-Kämpferin (C18-Stil)',
    tags: 'dragonball c18 kämpferin manga porträt',
    svg: `<path d="M102 188c0-74 34-122 78-122s78 48 78 122l-12 46H114z" fill="#fff"/>
      <path d="M126 144v48c0 38 24 68 54 78 30-10 54-40 54-78v-48l-28-24c-24 22-52 34-80 24z" fill="#fff"/>
      <path d="M138 166l32 8m40-8l-32 8"/>
      <circle cx="154" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <circle cx="206" cy="182" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M178 194l-3 14 8 2m-22 20c12 6 26 6 38 0M124 268l-24 68h160l-24-68z" fill="#fff"/>`
  },
  {
    name: 'Sieben-Sterne Dragon-Ball Emblem',
    tags: 'dragonball dragon ball kugel sterne symbol',
    svg: `<circle cx="180" cy="180" r="118" fill="#fff" stroke-width="4.5"/>
      <path d="M98 118c18-24 44-38 74-42" stroke-width="3"/>
      <path d="M180 108l6 14 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2zM134 156l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2zm92 0l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2zm-114 48l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2zm68 0l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2zm68 0l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2zm-68 44l5 12 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2z" fill="#14161a" stroke="none"/>`
  }
];

// 2. TIERE (Detaillierte anatomische/realistische Skizzen -> 111)
const TIERE_MOTIFS = [
  {
    name: 'Katze liegt auf dem Rücken mit Wollknäuel',
    tags: 'katze liegt rücken wollknäuel spielen wolle',
    svg: `<ellipse cx="148" cy="242" rx="90" ry="42" fill="#fff"/>
      <path d="M84 218c-22-18-24-48-2-64l-4-28 26 16c14-4 28-2 40 6l20-20 4 30c14 14 14 38-2 54" fill="#fff"/>
      <path d="M84 188c4-6 10-6 14 0m18 0c4-6 10-6 14 0M100 202l6 6 6-6m-6 6c-6 6-12 4-14 0m14 0c6 6 12 4 14 0"/>
      <path d="M126 206c-12-30 2-52 18-44 12 6 10 26 0 42m36-2c-4-34 12-50 26-40 10 8 6 28-4 40" fill="#fff"/>
      <path d="M202 276c28 16 58 6 70-18"/>
      <circle cx="278" cy="192" r="38" fill="#fff"/>
      <path d="M250 170c20 18 40 30 60 34m-62-10c22 14 42 22 62 22m-50-40c12 24 16 44 14 66m20-66c-14 22-28 40-46 52M242 204c-26 16-48 12-64 2"/>`
  },
  {
    name: 'Schleichender Tiger (Manga/Skizzen-Stil)',
    tags: 'tiger raubkatze streifen realistisch',
    svg: `<path d="M62 244c18-56 58-88 112-88h62l28-36 18 14-8 24 24 22-14 26h-28l-16 68h-28l6-54h-68l-18 54h-28l10-58c-22 12-40 18-52 12z" fill="#fff"/>
      <path d="M124 164l-8 28m26-34l-10 34m28-34l-8 32m32-32l-10 32m42-22l-18 14m-18-40l12 12"/>
      <circle cx="268" cy="158" r="4" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Heulender Wolf auf Felsen',
    tags: 'wolf fels wildtier detailliert',
    svg: `<path d="M114 276l16-94-12-54 22-46 18 22 22-46 18 28-14 44c26 32 42 74 42 146z" fill="#fff"/>
      <path d="M148 92l12-8m-16 24l18 14M132 162l22 10m-28 16l24 8M82 276l46-32h116l34 32z" fill="#fff"/>`
  },
  {
    name: 'Sitzende Katze mit feinem Fell',
    tags: 'katze haustier realistisch porträt',
    svg: `<path d="M128 118l-14-48 44 26c14-4 30-4 44 0l44-26-14 48c14 18 14 44 2 64l18 104H108l18-104c-12-20-12-46 2-64z" fill="#fff"/>
      <path d="M146 142l22 6-8 10zm68 0l-22 6 8 10z" fill="#14161a" stroke="none"/>
      <path d="M174 164l6 6 6-6m-6 6v10c-6 4-12 2-14-2m14 2c6 4 12 2 14-2M120 154l-36-8m36 16l-38 4m156-12l36-8m-36 16l38 4"/>
      <path d="M168 206v80m24-80v80M234 286c36 0 50-24 42-56-6-20-26-20-26 0"/>`
  },
  {
    name: 'Deutscher Schäferhund Porträt',
    tags: 'hund schäferhund porträt realistisch',
    svg: `<path d="M122 114l-14-62 48 34c16-4 32-4 48 0l48-34-14 62c16 20 18 52 0 74l-26 42h-64l-26-42c-18-22-16-54 0-74z" fill="#fff"/>
      <path d="M146 144l16 4m36-4l16 4M164 184h32l-16 18zm16 18v18c-8 6-18 6-24 0m24 0c8 6 18 6 24 0"/>
      <path d="M138 230l-24 72h132l-24-72"/>`
  },
  {
    name: 'Brüllender Löwe Detailstudie',
    tags: 'löwe mähne raubtier afrika',
    svg: `<path d="M180 48c24-14 48-6 58 14 24-2 42 16 40 40 20 14 22 40 8 60 12 24 0 52-24 58-4 24-24 40-48 36-18 16-46 16-68 0-24 6-46-12-48-36-24-8-34-34-24-58-12-20-8-46 12-58-2-24 18-42 42-38 12-18 34-22 52-18z" fill="#fff"/>
      <circle cx="180" cy="158" r="54" fill="#fff"/>
      <path d="M146 144l20 8m48-8l-20 8m-24 22h20l-10 12zm-16 28c14-10 38-10 52 0l-10 28h-32z"/>`
  },
  {
    name: 'Stürzender Steinadler',
    tags: 'adler vogel greifvogel flügel',
    svg: `<path d="M180 146c-54-76-118-84-146-46 24 14 48 20 72 18-28 16-44 36-46 58 32-6 60-18 84-34" fill="#fff"/>
      <path d="M180 146c54-76 118-84 146-46-24 14-48 20-72 18 28 16 44 36 46 58-32-6-60-18-84-34" fill="#fff"/>
      <path d="M162 126c4-28 22-40 36-22 8 10 16 10 22 6-6 14-18 20-28 20l-8 94-26-12z" fill="#fff"/>
      <path d="M162 224l-14 34m14-34l12 36m18-36l14 34"/>`
  },
  {
    name: 'Schlauer Rotfuchs im Schnee',
    tags: 'fuchs wald wildtier',
    svg: `<path d="M126 152l-18-58 46 30c18-6 34-6 52 0l46-30-18 58c10 18 6 44-16 58l16 80H126l16-80c-22-14-26-40-16-58z" fill="#fff"/>
      <path d="M126 174l54 40 54-40M152 162l12 6m32-6l-12 6"/>
      <circle cx="180" cy="212" r="5" fill="#14161a" stroke="none"/>
      <path d="M224 290c54 0 76-44 54-86-18-28-46-14-46 14"/>`
  },
  {
    name: 'Galoppierender Mustang',
    tags: 'pferd mustang galopp realistisch',
    svg: `<path d="M92 214c-18-48 12-94 58-98l28-46 20 12 36-8 14 26-28 22 8 44c36 10 62 38 66 84l-26 32m-96-46l-18 68m66-64l24 64M92 214l-32 48" fill="#fff"/>
      <path d="M168 74c-18 10-32 30-34 52m10-26c-14 14-22 30-22 48"/>
      <circle cx="218" cy="96" r="4" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Japanischer Koi-Karpfen',
    tags: 'koi fisch japan wasser',
    svg: `<path d="M92 246c14-78 68-136 138-156-10 42-2 82 26 112-46 18-92 48-132 82l-32-38z" fill="#fff"/>
      <path d="M148 158c-28-14-48 0-46 24m64-48c-24-22-48-16-54 6m68 62c28 16 48 6 48-16"/>
      <path d="M204 114c12-10 26-10 38 0m-48 26c14 10 30 12 44 6"/>`
  },
  {
    name: 'Eule im Sturzflug',
    tags: 'eule vogel flügel nacht',
    svg: `<path d="M180 144c-48-68-108-74-136-38 22 14 44 20 66 18-24 14-38 34-38 56 30-6 58-16 82-32" fill="#fff"/>
      <path d="M180 144c48-68 108-74 136-38-22 14-44 20-66 18 24 14 38 34 38 56-30-6-58-16-82-32" fill="#fff"/>
      <circle cx="164" cy="146" r="18" fill="#fff"/><circle cx="196" cy="146" r="18" fill="#fff"/>
      <circle cx="164" cy="146" r="6" fill="#14161a" stroke="none"/><circle cx="196" cy="146" r="6" fill="#14161a" stroke="none"/>
      <path d="M174 164l6 12 6-12zM160 184l-14 78h68l-14-78"/>`
  },
  {
    name: 'Elefant im Savannen-Marsch',
    tags: 'elefant afrika rüssel',
    svg: `<path d="M104 164c0-54 44-92 98-92 50 0 88 38 88 92v116h-44v-54h-64v54h-44v-56c-12 24-38 30-54 12-10-12-4-28 8-24 12 4 12-22 12-48z" fill="#fff"/>
      <path d="M148 112c-36-18-64 14-56 54 6 28 28 42 54 34" fill="#fff"/>
      <circle cx="140" cy="134" r="5" fill="#14161a" stroke="none"/>
      <path d="M98 188l-18 14m34-18l-12 18"/>`
  },
  {
    name: 'Hirsch-König mit großem Geweih',
    tags: 'hirsch geweih wald',
    svg: `<path d="M140 164c0-28 18-48 40-48s40 20 40 48l-14 48h-52z" fill="#fff"/>
      <path d="M148 124c-32-26-50-56-42-86m20 56l-32-12m38-14l-12-30M212 124c32-26 50-56 42-86m-20 56l32-12m-38-14l12-30"/>
      <circle cx="164" cy="158" r="4.5" fill="#14161a" stroke="none"/><circle cx="196" cy="158" r="4.5" fill="#14161a" stroke="none"/>
      <path d="M154 212l-18 96h88l-18-96"/>`
  },
  {
    name: 'Springender Orca-Wal',
    tags: 'wal orca meer ozean',
    svg: `<path d="M68 238c26-84 96-126 172-98 22 8 36 18 52 14-12 14-26 20-36 22 14 28 8 66-14 100l-24-18c-36-22-86-22-122-4l-14 22-14-38z" fill="#fff"/>
      <path d="M144 122l18-46 28 36" fill="#fff"/>
      <ellipse cx="222" cy="154" rx="16" ry="9" fill="#14161a" stroke="none"/>
      <path d="M44 278c28-14 56-14 84 0s56 14 84 0 56-14 84 0"/>`
  }
];

// 3. FANTASIE (Dragon-Ball / Anime-Fantasie -> 111)
const FANTASIE_MOTIFS = [
  {
    name: 'Himmelsdrache im Zorn',
    tags: 'drache dragonball shenlong flügel feuer',
    svg: `<path d="M148 164c-46-66-98-70-112-30 22 10 44 12 64 8-22 18-32 38-28 58 26-10 48-22 68-36z" fill="#fff"/>
      <path d="M196 154c46-64 98-66 112-26-22 10-44 10-64 6 22 18 30 38 26 58-24-10-46-22-66-38z" fill="#fff"/>
      <path d="M150 158c-8-38 8-76 34-88l26-12-12 24 22 6-18 16c-6 20-4 42 4 64 12 36 8 78-16 114l-16-28c-16-24-22-60-24-96z" fill="#fff"/>
      <path d="M164 282c-28 24-60 24-82 6l14-18"/>`
  },
  {
    name: 'Dämonen-Krieger mit Hörnern (Dabura-Stil)',
    tags: 'dämon hörner kämpfer dragonball fantasie',
    svg: `<path d="M118 104c-26-28-28-58-10-76 4 24 16 42 32 54m102 22c26-28 28-58 10-76-4 24-16 42-32 54" fill="#fff"/>
      <path d="M126 118v58c0 38 24 68 54 78 30-10 54-40 54-78v-58z" fill="#fff"/>
      <path d="M134 154l34 12m58-12l-34 12M152 170l8 4m40-4l-8 4M164 214h32M94 244l86 24 86-24 28 96H66z" fill="#fff"/>`
  },
  {
    name: 'Phönix mit Flammenaura',
    tags: 'phönix feuer flügel anime',
    svg: `<path d="M180 156c-48-74-106-86-132-44 26 14 52 18 76 14-34 22-48 48-44 74 34-10 64-24 88-44" fill="#fff"/>
      <path d="M180 156c48-74 106-86 132-44-26 14-52 18-76 14 34 22 48 48 44 74-34-10-64-24-88-44" fill="#fff"/>
      <path d="M166 134c0-32 14-54 28-64l-8 26 16-12-8 30c-4 28-4 64 12 104-12 28-14 56-6 82-18-24-28-56-34-166z" fill="#fff"/>`
  },
  {
    name: 'Geflügelter Wächter-Engel',
    tags: 'engel flügel krieger himmel',
    svg: `<path d="M150 156c-54-62-110-56-120-12 22 12 44 16 64 14-28 16-44 38-44 62 28-6 52-16 74-32" fill="#fff"/>
      <path d="M210 156c54-62 110-56 120-12-22 12-44 16-64 14 28 16 44 38 44 62-28-6-52-16-74-32" fill="#fff"/>
      <path d="M144 122c0-26 16-46 36-46s36 20 36 46v32c0 24-16 42-36 42s-36-18-36-42z" fill="#fff"/>
      <path d="M150 196l-18 118h96l-18-118z" fill="#fff"/>`
  },
  {
    name: 'Einhorn im Sturm',
    tags: 'einhorn horn pferd magisch',
    svg: `<path d="M116 290c-6-52 16-94 54-102l26-54 34 8 12 24-26 22 6 38c34 10 56 36 58 64z" fill="#fff"/>
      <path d="M206 132l34-66-16 70z" fill="#fff"/>
      <path d="M188 128c-26 16-42 44-42 78M146 156c-18 12-28 32-28 56"/>
      <circle cx="218" cy="154" r="4" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Schwebende Götter-Festung',
    tags: 'festung insel dragonball tempel gottes',
    svg: `<ellipse cx="180" cy="212" rx="124" ry="26" fill="#fff"/>
      <path d="M136 234l22 76h44l22-76"/>
      <path d="M126 194c0-38 24-68 54-68s54 30 54 68z" fill="#fff"/>
      <path d="M180 126V86m-14 14h28M94 198l-14-34 24-16m162 50l14-34-24-16"/>`
  },
  {
    name: 'Kaiserschwert in den Wolken',
    tags: 'schwert dragonball z-schwert klinge',
    svg: `<path d="M166 48l14-20 14 20v164h-28z" fill="#fff"/>
      <path d="M180 48v164M122 212h116l-14 18H136z" fill="#fff"/>
      <rect x="170" y="230" width="20" height="58" fill="#fff"/>
      <circle cx="180" cy="298" r="14" fill="#fff"/>`
  },
  {
    name: 'Magisches Beschwörungs-Buch',
    tags: 'zauberbuch magie runen',
    svg: `<path d="M54 148c44-18 86-12 126 18 40-30 82-36 126-18v126c-44-18-86-12-126 18-40-30-82-36-126-18z" fill="#fff"/>
      <path d="M180 166v126M82 174c24-6 48-2 72 10m-72 24c24-6 48-2 72 10m52-44c24-12 48-16 72-10m-72 44c24-12 48-16 72-10"/>
      <circle cx="180" cy="96" r="28" fill="#fff"/>
      <path d="M180 68l16 44-36-26h40l-36 26z"/>`
  },
  {
    name: 'Sternen-Magier mit Kapuze',
    tags: 'magier zauberer kapuze stab',
    svg: `<path d="M180 56l64 114H116z" fill="#fff"/>
      <path d="M142 154c14 24 62 24 76 0"/>
      <circle cx="164" cy="146" r="4" fill="#14161a" stroke="none"/><circle cx="196" cy="146" r="4" fill="#14161a" stroke="none"/>
      <path d="M116 170l-28 144h184l-28-144z" fill="#fff"/>
      <path d="M268 78v236" stroke-width="4.5"/><circle cx="268" cy="64" r="16" fill="#fff"/>`
  },
  {
    name: 'Pegasus über den Gipfeln',
    tags: 'pegasus pferd flügel',
    svg: `<path d="M148 176c-46-66-92-70-106-32 20 12 42 14 62 12-20 16-28 34-22 52 24-6 46-18 66-32z" fill="#fff"/>
      <path d="M144 288l12-86 38-64 26 8 10 20-24 20 8 42c24 10 42 30 46 60z" fill="#fff"/>`
  },
  {
    name: 'Meerjungfrau im Korallenriff',
    tags: 'meerjungfrau ozean fantasie',
    svg: `<circle cx="176" cy="108" r="28" fill="#fff"/>
      <path d="M158 138l-10 64c0 34 24 58 64 62l34 24-8-38c-26-12-38-34-38-66l-10-46z" fill="#fff"/>
      <path d="M246 288l32-18-16-32-24 26z" fill="#fff"/>
      <path d="M84 294c26-28 62-34 94-18 28-14 62-8 88 18z" fill="#fff"/>`
  },
  {
    name: 'Kristall-Drachenei',
    tags: 'drachenei ei schuppen',
    svg: `<path d="M180 62c52 0 86 68 86 138 0 58-38 96-86 96s-86-38-86-96c0-70 34-138 86-138z" fill="#fff"/>
      <path d="M108 164l44-24 38 32 42-28 28 24m-154 48l48 22 34-28 42 26 30-22"/>`
  },
  {
    name: 'Cyber-Mecha Helm (Saiyajin-Scouter)',
    tags: 'scouter visier dragonball mecha',
    svg: `<path d="M108 164c0-54 34-94 72-94s72 40 72 94v46c0 46-32 80-72 80s-72-34-72-80z" fill="#fff"/>
      <path d="M98 148h164l-14 34H112z" fill="#fff"/>
      <rect x="184" y="152" width="66" height="26" rx="4" fill="#fff"/>
      <path d="M250 164h28v34h-18M124 226l56 18 56-18"/>`
  },
  {
    name: 'Greif (Löwe & Adler)',
    tags: 'greif fabelwesen flügel',
    svg: `<path d="M148 166c-46-66-92-70-106-32 20 12 42 14 62 12-20 16-28 34-22 52 24-6 46-18 66-32z" fill="#fff"/>
      <path d="M146 286l14-82 34-68 38 8 10 18-28 12 10 44c26 10 44 32 48 68z" fill="#fff"/>`
  }
];

// 4. LANDSCHAFTEN (Anime/Toriyama & realistische Landschaften -> 111)
const LANDSCHAFTEN_MOTIFS = [
  {
    name: 'Felsen-Schlucht für Kämpfe (Wasteland)',
    tags: 'felsen schlucht dragonball kampfplatz berge',
    svg: `<path d="M32 288l58-156 38 44 46-102 48 92 42-68 64 190z" fill="#fff"/>
      <path d="M90 132l12 156m72-214l-10 214m100-190l-14 190M32 288h296"/>
      <path d="M56 84c28-14 64-14 92 0m98-18c26-12 58-12 84 0"/>`
  },
  {
    name: 'Planet Namek mit drei Sonnen',
    tags: 'namek dragonball planet bäume wasser',
    svg: `<circle cx="96" cy="76" r="20" fill="#fff"/><circle cx="152" cy="58" r="14" fill="#fff"/><circle cx="268" cy="86" r="22" fill="#fff"/>
      <path d="M32 254c54-34 114-34 168 0 42-22 86-22 128 0v42H32z" fill="#fff"/>
      <path d="M112 232v-94m134 102v-76"/>
      <circle cx="112" cy="124" r="32" fill="#fff"/><circle cx="246" cy="152" r="26" fill="#fff"/>`
  },
  {
    name: 'Bergpanorama bei Sonnenaufgang',
    tags: 'berge sonne gipfel realistisch',
    svg: `<circle cx="256" cy="96" r="30" fill="#fff"/>
      <path d="M36 286l88-146 56 82 54-106 90 170z" fill="#fff"/>
      <path d="M98 182l26 18 22-18m66-24l22 18 24-18M36 286h288"/>`
  },
  {
    name: 'Japanischer Torii-Schrein am See',
    tags: 'torii japan see berge fuji',
    svg: `<path d="M108 136h144m-132 26h120m-96-26v136m72-136v136" stroke-width="5"/>
      <path d="M98 132c48 10 116 10 164 0"/>
      <path d="M32 272c96-14 196-14 296 0"/>
      <path d="M36 242l68-94 46 66"/>`
  },
  {
    name: 'Leuchtturm an stürmischer Küste',
    tags: 'leuchtturm meer klippen wellen',
    svg: `<path d="M36 288l68-92h104l26 92z" fill="#fff"/>
      <path d="M132 196l12-104h36l12 104z" fill="#fff"/>
      <rect x="140" y="68" width="40" height="24" fill="#fff"/>
      <path d="M136 68l24-22 24 22z" fill="#fff"/>
      <path d="M188 76l92-22m-92 32l92 14M208 264c24-10 48-10 72 0s48 10 48 0"/>`
  },
  {
    name: 'Wasserfall im Bambuswald',
    tags: 'wasserfall felsen wald natur',
    svg: `<path d="M36 104h92v180H36zm196 0h92v180h-92z" fill="#fff"/>
      <path d="M128 104h104v172H128z" fill="#fff"/>
      <path d="M154 114v144m26-144v144m26-144v144"/>
      <ellipse cx="180" cy="278" rx="92" ry="18" fill="#fff"/>`
  },
  {
    name: 'Kame-Insel im Ozean',
    tags: 'insel palmen meer dragonball kame house',
    svg: `<path d="M68 264c48-42 176-42 224 0z" fill="#fff"/>
      <path d="M174 234c-8-46 6-94 26-128"/>
      <path d="M200 106c-32-16-62-4-74 22m74-22c-24-32-54-36-78-18m78 18c32-18 64-8 76 18m-76-18c26-30 58-32 78-12"/>
      <path d="M36 268h288"/>`
  },
  {
    name: 'Kirschblüten-Allee am Fluss',
    tags: 'kirschblüten japan weg fluss',
    svg: `<path d="M36 288c66-46 98-86 112-128m176 128c-66-46-98-86-112-128"/>
      <path d="M84 186c-32-24-38-68-12-94 26-26 70-18 86 14 22-8 44 10 38 36"/>
      <path d="M276 186c32-24 38-68 12-94-26-26-70-18-86 14"/>
      <path d="M36 288h288"/>`
  },
  {
    name: 'Wüstendünen mit Felsen',
    tags: 'wüste dünen sonne',
    svg: `<circle cx="116" cy="96" r="28" fill="#fff"/>
      <path d="M36 238c68-42 134-42 204 0 32-18 62-18 84-6v56H36z" fill="#fff"/>
      <path d="M36 268c82-32 162-16 288 18"/>
      <path d="M242 224v-76a12 12 0 0 1 24 0v76m-24-38h-18v-22m42 12h18v-24"/>`
  },
  {
    name: 'Segelschiff im Mondlicht',
    tags: 'segelschiff meer mond',
    svg: `<circle cx="180" cy="186" r="52" fill="#fff"/>
      <path d="M174 84v132m0-124l66 106h-66zm-8 22l-52 84h52z" fill="#fff"/>
      <path d="M108 218h144l-22 32H130z" fill="#fff"/>
      <path d="M36 254c32-12 64-12 96 0s64 12 96 0 64-12 96 0"/>`
  },
  {
    name: 'Nordlicht über Kiefernwald',
    tags: 'wald tannen nordlicht nacht',
    svg: `<path d="M96 276l34-124 34 124zm76 0l38-152 38 152zm-124 0l28-98 28 98zm194 0l28-108 28 108z" fill="#fff"/>
      <path d="M36 276h288M48 112c48-28 94 18 140-10s88-18 128 8"/>`
  },
  {
    name: 'Brücke über tiefem Fluss',
    tags: 'brücke fluss wald',
    svg: `<path d="M52 246c68-68 188-68 256 0" stroke-width="5"/>
      <path d="M52 214c68-68 188-68 256 0"/>
      <path d="M84 218v24m48-44v24m48-30v24m48-24v24m48-12v24"/>
      <path d="M36 286c48-18 96-18 144 0s96 18 144 0"/>`
  },
  {
    name: 'Heißluftballon über Gebirge',
    tags: 'ballon himmel berge',
    svg: `<path d="M126 116a54 54 0 1 1 108 0c0 34-28 58-38 78h-32c-10-20-38-44-38-78z" fill="#fff"/>
      <rect x="166" y="212" width="28" height="22" rx="4" fill="#fff"/>
      <path d="M164 194l4 18m28-18l-4 18M36 292c68-28 136-28 204 0 28-16 58-16 84 0"/>`
  },
  {
    name: 'Winterliche Berghütte',
    tags: 'winter schnee berge',
    svg: `<path d="M116 204l64-58 64 58v74H116z" fill="#fff"/>
      <path d="M104 212l76-70 76 70"/>
      <rect x="166" y="232" width="28" height="46" fill="#fff"/>
      <path d="M36 278c92-18 196-18 288 0M218 112c10-16 24-22 38-18"/>`
  }
];

// 5. HÄUSER (Inkl. Capsule-Kuppelhaus & japanische/detaillierte Architektur -> 111)
const HAEUSER_MOTIFS = [
  {
    name: 'Capsule-Kuppelhaus (Dragon-Ball Stil)',
    tags: 'capsule corp haus kuppel dragonball zukunft',
    svg: `<path d="M68 268c0-82 50-138 112-138s112 56 112 138z" fill="#fff"/>
      <path d="M154 132V84h52v48" fill="#fff"/>
      <rect x="148" y="206" width="64" height="62" rx="22" fill="#fff"/>
      <ellipse cx="106" cy="212" rx="22" ry="18" fill="#fff"/>
      <ellipse cx="254" cy="212" rx="22" ry="18" fill="#fff"/>
      <path d="M42 268h276"/>`
  },
  {
    name: 'Kame-House auf kleiner Insel',
    tags: 'kame house insel dragonball haus meer',
    svg: `<path d="M72 206h168v72H72z" fill="#fff"/>
      <path d="M58 206l98-62 98 62z" fill="#fff"/>
      <rect x="116" y="226" width="38" height="52" fill="#fff"/>
      <rect x="176" y="222" width="44" height="32" fill="#fff"/>
      <path d="M242 206V102m0 0l-28 18m28-18l30 16M40 278h280"/>`
  },
  {
    name: 'Japanische Pagode',
    tags: 'pagode tempel japan architektur',
    svg: `<path d="M126 286h108v-46H126z" fill="#fff"/>
      <path d="M100 240c40-8 120-8 160 0l-22-24H122z" fill="#fff"/>
      <path d="M138 216h84v-40h-84z" fill="#fff"/>
      <path d="M114 176c34-8 98-8 132 0l-20-22h-92z" fill="#fff"/>
      <path d="M150 154h60v-36h-60z" fill="#fff"/>
      <path d="M128 118l52-42 52 42z" fill="#fff"/>
      <path d="M180 76V46"/>`
  },
  {
    name: 'Gemütliches Landhaus mit Garten',
    tags: 'haus landhaus garten dach',
    svg: `<path d="M74 176l106-84 106 84v118H74z" fill="#fff"/>
      <path d="M58 186l122-96 122 96"/>
      <rect x="156" y="220" width="48" height="74" fill="#fff"/>
      <rect x="98" y="204" width="38" height="38" fill="#fff"/>
      <rect x="224" y="204" width="38" height="38" fill="#fff"/>
      <path d="M236 126V92h26v54"/>`
  },
  {
    name: 'Moderne Glasvilla',
    tags: 'villa modern haus',
    svg: `<rect x="58" y="164" width="244" height="122" fill="#fff"/>
      <rect x="116" y="102" width="166" height="62" fill="#fff"/>
      <rect x="78" y="188" width="76" height="98" fill="#fff"/>
      <rect x="176" y="188" width="104" height="64" fill="#fff"/>
      <path d="M44 286h272"/>`
  },
  {
    name: 'Fachwerkhaus Altstadt',
    tags: 'fachwerkhaus altstadt',
    svg: `<path d="M92 162l88-88 88 88v130H92z" fill="#fff"/>
      <path d="M92 162h176M92 224h176M180 74v88m-44 0v62m88-62v62M112 162l24 62m112-62l-24 62"/>
      <rect x="158" y="238" width="44" height="54" fill="#fff"/>`
  },
  {
    name: 'Ritterburg mit Türmen',
    tags: 'burg schloss turm',
    svg: `<path d="M68 124h36v164H68zm188 0h36v164h-36z" fill="#fff"/>
      <path d="M104 168h152v120H104z" fill="#fff"/>
      <path d="M62 124l24-38 24 38m140 0l24-38 24 38"/>
      <path d="M154 288v-54a26 26 0 0 1 52 0v54"/>`
  },
  {
    name: 'Baumhaus mit Hängebrücke',
    tags: 'baumhaus baum abenteuer',
    svg: `<path d="M148 310V182m64 128V182"/>
      <path d="M98 186l82-64 82 64v68H98z" fill="#fff"/>
      <rect x="162" y="204" width="36" height="50" fill="#fff"/>
      <path d="M174 254v56m26-56v56m-26-40h26m-26 20h26"/>`
  },
  {
    name: 'Gewächshaus voller Pflanzen',
    tags: 'gewächshaus glas pflanzen',
    svg: `<path d="M72 174l108-78 108 78v116H72z" fill="#fff"/>
      <path d="M180 96v194m-54-154v154m108-154v154M72 174h216M72 232h216"/>
      <circle cx="116" cy="258" r="16"/><circle cx="244" cy="258" r="16"/>`
  },
  {
    name: 'Stadthaus-Reihe',
    tags: 'stadthaus straße',
    svg: `<rect x="52" y="138" width="84" height="154" fill="#fff"/>
      <rect x="136" y="106" width="88" height="186" fill="#fff"/>
      <rect x="224" y="152" width="84" height="140" fill="#fff"/>
      <path d="M52 138l42-38 42 38m88 14l42-38 42 38"/>
      <rect x="164" y="236" width="32" height="56" fill="#fff"/>`
  },
  {
    name: 'Blockhütte im Wald',
    tags: 'blockhütte wald holz',
    svg: `<path d="M84 186l96-74 96 74v102H84z" fill="#fff"/>
      <path d="M84 214h192M84 242h192M84 270h192"/>
      <rect x="158" y="228" width="44" height="60" fill="#fff"/>
      <path d="M224 128V92h24v54"/>`
  },
  {
    name: 'Dojo-Kampfarena (Tenkaichi-Stil)',
    tags: 'dojo arena turnier dragonball haus',
    svg: `<path d="M58 272h244l-16-44H74z" fill="#fff"/>
      <path d="M86 228V124h188v104"/>
      <path d="M68 124l112-52 112 52z" fill="#fff"/>
      <path d="M156 228v-64h48v64"/>`
  },
  {
    name: 'Tiny House auf Rädern',
    tags: 'tiny house wohnwagen',
    svg: `<path d="M64 176c0-32 24-56 56-56h120c28 0 52 24 52 56v78H64z" fill="#fff"/>
      <circle cx="178" cy="264" r="24" fill="#fff"/>
      <rect x="94" y="150" width="54" height="44" rx="8" fill="#fff"/>
      <rect x="172" y="150" width="50" height="104" fill="#fff"/>`
  },
  {
    name: 'Eckhaus in Perspektive',
    tags: 'haus perspektive straße',
    svg: `<path d="M92 148l98-58 98 58v132H92z" fill="#fff"/>
      <path d="M190 90v190M92 148h196"/>
      <rect x="118" y="212" width="38" height="68" fill="#fff"/>
      <rect x="218" y="180" width="44" height="42" fill="#fff"/>`
  }
];

// 6. NATUR (PFLANZEN) -> 111
const NATUR_MOTIFS = [
  {
    name: 'Detaillierte Rose mit Dornen',
    tags: 'rose blume blüte blatt',
    svg: `<path d="M180 186v126m0-56c-32-12-46-32-44-50 22-4 40 12 44 50zm0 18c32-12 46-32 44-50-22-4-40 12-44 50z" fill="#fff"/>
      <path d="M124 134c0 42 26 70 56 70s56-28 56-70c0-36-26-66-56-66s-56 30-56 66z" fill="#fff"/>
      <path d="M152 126c14-18 42-18 56 0-10 22-46 22-56 0zm12-8c10-8 22-8 32 0"/>`
  },
  {
    name: 'Kirschblüten-Ast im Wind',
    tags: 'kirschblüte sakura japan blume',
    svg: `<path d="M54 236c76-36 154-68 252-122"/>
      <circle cx="144" cy="174" r="28" fill="#fff"/><circle cx="144" cy="174" r="8" fill="#fff"/>
      <circle cx="228" cy="136" r="32" fill="#fff"/><circle cx="228" cy="136" r="9" fill="#fff"/>
      <circle cx="268" cy="178" r="22" fill="#fff"/><circle cx="268" cy="178" r="6" fill="#fff"/>`
  },
  {
    name: 'Bonsai-Baum in Schale',
    tags: 'bonsai baum japan natur',
    svg: `<path d="M104 256h152l-18 44H122z" fill="#fff"/>
      <path d="M168 256c-12-44 12-76 28-112m-12 56c-28-14-48-10-64-4m64-24c28-14 52-10 68-4"/>
      <ellipse cx="198" cy="112" rx="64" ry="32" fill="#fff"/>
      <ellipse cx="114" cy="176" rx="46" ry="24" fill="#fff"/>
      <ellipse cx="256" cy="164" rx="42" ry="22" fill="#fff"/>`
  },
  {
    name: 'Monstera-Blatt botanisch',
    tags: 'monstera blatt pflanze',
    svg: `<path d="M180 318V116" stroke-width="5"/>
      <path d="M180 62c62 12 104 68 94 136-6 44-42 74-94 64-52 10-88-20-94-64-10-68 32-124 94-136z" fill="#fff"/>
      <path d="M108 134l44 16m-58 34l54 8m94-58l-44 16m58 34l-54 8"/>`
  },
  {
    name: 'Sonnenblume',
    tags: 'sonnenblume blume',
    svg: `<path d="M180 202v116"/>
      <circle cx="180" cy="144" r="38" fill="#fff"/>
      <path d="M180 48c12 22 12 40 0 58-12-18-12-36 0-58zm0 134c12 22 12 40 0 58-12-18-12-36 0-58zM84 144c22-12 40-12 58 0-18 12-36 12-58 0zm134 0c22-12 40-12 58 0-18 12-36 12-58 0z" fill="#fff"/>
      <path d="M112 76c22 10 34 24 42 42-18-8-32-20-42-42zm136 0c-22 10-34 24-42 42 18-8 32-20 42-42zm-136 136c22-10 34-24 42-42-18 8-32 20-42 42zm136 0c-22-10-34-24-42-42 18 8 32 20 42 42z" fill="#fff"/>`
  },
  {
    name: 'Lotusblüte auf Welle',
    tags: 'lotus blüte wasser',
    svg: `<path d="M180 76c28 38 28 84 0 124-28-40-28-86 0-124z" fill="#fff"/>
      <path d="M180 200c-44-16-74-52-74-98 34 12 58 46 74 98zm0 0c44-16 74-52 74-98-34 12-58 46-74 98z" fill="#fff"/>
      <path d="M180 200c-62 4-100-18-114-54 38-6 78 14 114 54zm0 0c62 4 100-18 114-54-38-6-78 14-114 54z" fill="#fff"/>
      <ellipse cx="180" cy="236" rx="116" ry="26"/>`
  },
  {
    name: 'Senzu-Bohnen Zweig',
    tags: 'senzu bohnen dragonball pflanze blätter',
    svg: `<path d="M84 264c42-64 114-114 196-152"/>
      <ellipse cx="136" cy="202" rx="22" ry="12" transform="rotate(-30 136 202)" fill="#fff"/>
      <ellipse cx="186" cy="176" rx="22" ry="12" transform="rotate(-30 186 176)" fill="#fff"/>
      <ellipse cx="236" cy="148" rx="20" ry="11" transform="rotate(-30 236 148)" fill="#fff"/>
      <path d="M174 226c0 24 24 44 46 36 14-6 18-24 6-36z" fill="#fff"/>`
  },
  {
    name: 'Kaktus im Terrakotta-Topf',
    tags: 'kaktus topf sukkulente',
    svg: `<path d="M118 228h124l-18 76h-88z" fill="#fff"/>
      <path d="M158 228V102a22 22 0 0 1 44 0v126" fill="#fff"/>
      <path d="M158 176h-28v-42a12 12 0 0 1 24 0v18m48 4h28v-46a12 12 0 0 0-24 0v22" fill="#fff"/>`
  },
  {
    name: 'Fliegenpilz im Wald',
    tags: 'pilz wald',
    svg: `<path d="M154 186l-10 112h72l-10-112z" fill="#fff"/>
      <path d="M84 186c0-56 44-98 96-98s96 42 96 98z" fill="#fff"/>
      <circle cx="144" cy="134" r="14" fill="#fff"/><circle cx="204" cy="126" r="18" fill="#fff"/><circle cx="228" cy="162" r="10" fill="#fff"/>`
  },
  {
    name: 'Tulpen-Bouquet',
    tags: 'tulpe blumen',
    svg: `<path d="M136 172v124m44-154v154m44-124v124"/>
      <path d="M112 126c0 34 48 34 48 0v-24l-14 14-10-18-10 18-14-14z" fill="#fff"/>
      <path d="M156 96c0 34 48 34 48 0v-24l-14 14-10-18-10 18-14-14z" fill="#fff"/>
      <path d="M200 126c0 34 48 34 48 0v-24l-14 14-10-18-10 18-14-14z" fill="#fff"/>`
  },
  {
    name: 'Eichenblatt',
    tags: 'eiche blatt',
    svg: `<path d="M180 310V114"/>
      <path d="M180 70c22 0 32 18 18 32 28-6 44 16 24 34 28 2 38 28 14 42 22 14 16 44-12 44 10 20-8 44-44 38-36 6-54-18-44-38-28 0-34-30-12-44-24-14-14-40 14-42-20-18-4-40 24-34-14-14-4-32 18-32z" fill="#fff"/>`
  },
  {
    name: 'Farnwedel',
    tags: 'farn pflanze',
    svg: `<path d="M180 310c0-84-26-148-44-194-12-30 22-46 38-22 10 14-2 32-18 22"/>
      <path d="M174 268l-46-22m48-28l-52-24m52-26l-46-24m48 124l46-22m-48-28l52-24m-52-26l46-24"/>`
  },
  {
    name: 'Lavendel',
    tags: 'lavendel blume',
    svg: `<path d="M144 312l54-224M196 312l-18-168"/>
      <ellipse cx="192" cy="96" rx="10" ry="16" fill="#fff"/>
      <ellipse cx="174" cy="126" rx="11" ry="16" fill="#fff"/>
      <ellipse cx="204" cy="134" rx="11" ry="16" fill="#fff"/>
      <ellipse cx="166" cy="164" rx="12" ry="18" fill="#fff"/>
      <ellipse cx="194" cy="174" rx="12" ry="18" fill="#fff"/>`
  },
  {
    name: 'Mohnblume',
    tags: 'mohnblume blume',
    svg: `<path d="M180 312c-8-48 8-96 0-144"/>
      <path d="M116 122c0 46 32 72 64 72s64-26 64-72c-16-24-44-24-64 0-20-24-48-24-64 0z" fill="#fff"/>
      <circle cx="180" cy="144" r="14" fill="#14161a"/>`
  }
];

// 7. SÜSSE TIERE (Inkl. Meister Quitte / Puar / Kätzchen im Manga-Stil -> 111)
const SUESSE_TIERE_MOTIFS = [
  {
    name: 'Kawaii Kätzchen mit Wollknäuel',
    tags: 'süß katze kätzchen wollknäuel manga',
    svg: `<path d="M112 162l-10-44 38 22c26-8 54-8 80 0l38-22-10 44c12 18 12 42 0 58H112c-12-16-12-40 0-58z" fill="#fff"/>
      <circle cx="148" cy="176" r="8" fill="#14161a" stroke="none"/><circle cx="212" cy="176" r="8" fill="#14161a" stroke="none"/>
      <path d="M170 192c5 6 15 6 20 0M116 220l-14 68h116l-14-68"/>
      <circle cx="268" cy="256" r="34" fill="#fff"/>
      <path d="M244 238c16 16 32 24 48 26m-50-6c18 12 34 18 50 18"/>`
  },
  {
    name: 'Weiser Turm-Kater (Quitte-Stil)',
    tags: 'katze stab manga dragonball quitte süß',
    svg: `<path d="M118 122l-14-46 42 26c22-6 46-6 68 0l42-26-14 46c16 22 14 54-4 76l16 96H106l16-96c-18-22-20-54-4-76z" fill="#fff"/>
      <path d="M142 152c10-10 24-10 32 0m12 0c8-10 22-10 32 0M174 166l6 6 6-6"/>
      <path d="M84 114v190" stroke-width="5"/>`
  },
  {
    name: 'Pummeliger Baby-Panda',
    tags: 'panda bär süß kawaii',
    svg: `<circle cx="116" cy="96" r="24" fill="#14161a"/><circle cx="244" cy="96" r="24" fill="#14161a"/>
      <circle cx="180" cy="148" r="68" fill="#fff"/>
      <ellipse cx="152" cy="146" rx="18" ry="22" fill="#14161a"/><ellipse cx="208" cy="146" rx="18" ry="22" fill="#14161a"/>
      <circle cx="154" cy="142" r="5" fill="#fff" stroke="none"/><circle cx="206" cy="142" r="5" fill="#fff" stroke="none"/>
      <ellipse cx="180" cy="248" rx="64" ry="54" fill="#fff"/>`
  },
  {
    name: 'Schlafendes Häschen',
    tags: 'hase kaninchen schlafen süß',
    svg: `<ellipse cx="180" cy="216" rx="76" ry="62" fill="#fff"/>
      <path d="M128 164c-34-44-42-88-18-98 22-8 38 34 42 86m56 12c34-44 42-88 18-98-22-8-38 34-42 86" fill="#fff"/>
      <path d="M144 214c8 6 18 6 26 0m20 0c8 6 18 6 26 0m-42 18c4 4 10 4 14 0"/>`
  },
  {
    name: 'Kleiner Shiba Inu Welpe',
    tags: 'hund shiba welpe süß',
    svg: `<path d="M116 122l-10-46 40 24c22-6 46-6 68 0l40-24-10 46c16 20 18 52-2 74-18 20-42 26-62 26s-44-6-62-26c-20-22-18-54-2-74z" fill="#fff"/>
      <circle cx="150" cy="154" r="7" fill="#14161a" stroke="none"/><circle cx="210" cy="154" r="7" fill="#14161a" stroke="none"/>
      <path d="M174 176h12l-6 8zm-10 18c8 8 24 8 32 0"/>
      <path d="M138 220l-14 72h112l-14-72"/>`
  },
  {
    name: 'Lächelnder Axolotl',
    tags: 'axolotl süß kawaii',
    svg: `<path d="M98 134l-36-22m32 36-42 0m46 14-36 22M262 134l36-22m-32 36 42 0m-46 14 36 22"/>
      <ellipse cx="180" cy="158" rx="82" ry="58" fill="#fff"/>
      <circle cx="144" cy="154" r="7" fill="#14161a" stroke="none"/><circle cx="216" cy="154" r="7" fill="#14161a" stroke="none"/>
      <path d="M160 176c14 10 26 10 40 0M138 214l-14 78h112l-14-78"/>`
  },
  {
    name: 'Baby-Pinguin mit Schal',
    tags: 'pinguin schal winter süß',
    svg: `<ellipse cx="180" cy="194" rx="74" ry="96" fill="#fff"/>
      <ellipse cx="180" cy="212" rx="52" ry="68" fill="#fff"/>
      <circle cx="156" cy="148" r="6" fill="#14161a" stroke="none"/><circle cx="204" cy="148" r="6" fill="#14161a" stroke="none"/>
      <path d="M168 164l12 12 12-12z" fill="#fff"/>
      <rect x="122" y="182" width="116" height="24" rx="10" fill="#fff"/>`
  },
  {
    name: 'Frosch mit kleiner Krone',
    tags: 'frosch krone süß',
    svg: `<path d="M148 92l12-26 20 18 20-18 12 26z" fill="#fff"/>
      <circle cx="136" cy="126" r="24" fill="#fff"/><circle cx="224" cy="126" r="24" fill="#fff"/>
      <circle cx="136" cy="126" r="8" fill="#14161a" stroke="none"/><circle cx="224" cy="126" r="8" fill="#14161a" stroke="none"/>
      <ellipse cx="180" cy="204" rx="86" ry="68" fill="#fff"/>
      <path d="M144 196c24 18 48 18 72 0"/>`
  },
  {
    name: 'Kleiner Roter Panda',
    tags: 'roter panda süß',
    svg: `<path d="M116 118l-14-44 42 22c24-8 48-8 72 0l42-22-14 44c18 22 18 54-6 74-24 18-92 18-116 0-24-20-24-52-6-74z" fill="#fff"/>
      <circle cx="150" cy="148" r="7" fill="#14161a" stroke="none"/><circle cx="210" cy="148" r="7" fill="#14161a" stroke="none"/>
      <path d="M236 276c44 0 64-32 46-66-16-28-40-10-44 12"/>`
  },
  {
    name: 'Süßes Küken',
    tags: 'küken ei süß',
    svg: `<circle cx="180" cy="138" r="56" fill="#fff"/>
      <circle cx="160" cy="136" r="6" fill="#14161a" stroke="none"/><circle cx="200" cy="136" r="6" fill="#14161a" stroke="none"/>
      <path d="M172 148l8 12 8-12z" fill="#fff"/>
      <path d="M106 194l22 18 24-18 28 18 28-18 24 18 22-18v32c0 42-34 72-74 72s-74-30-74-72z" fill="#fff"/>`
  },
  {
    name: 'Seehund-Baby',
    tags: 'seehund robbe süß',
    svg: `<path d="M116 256c0-54 24-126 64-126s64 72 64 126c0 24-28 36-64 36s-64-12-64-36z" fill="#fff"/>
      <circle cx="156" cy="166" r="7" fill="#14161a" stroke="none"/><circle cx="204" cy="166" r="7" fill="#14161a" stroke="none"/>
      <path d="M170 186c5 6 15 6 20 0M116 226l-34-16m162 16l34-16"/>`
  },
  {
    name: 'Schlafender Koala',
    tags: 'koala baum süß',
    svg: `<circle cx="96" cy="144" r="36" fill="#fff"/><circle cx="264" cy="144" r="36" fill="#fff"/>
      <circle cx="180" cy="164" r="62" fill="#fff"/>
      <ellipse cx="180" cy="174" rx="14" ry="22" fill="#14161a"/>
      <path d="M138 158c8 6 16 6 24 0m36 0c8 6 16 6 24 0M144 226l-18 68h108l-18-68"/>`
  },
  {
    name: 'Kleiner Igel',
    tags: 'igel süß',
    svg: `<path d="M74 236c0-64 52-112 118-112 52 0 94 42 94 94v18z" fill="#fff"/>
      <circle cx="236" cy="196" r="5" fill="#14161a" stroke="none"/><circle cx="284" cy="216" r="6" fill="#14161a" stroke="none"/>
      <circle cx="154" cy="100" r="24" fill="#fff"/>`
  },
  {
    name: 'Fluffy Hamster',
    tags: 'hamster süß',
    svg: `<circle cx="132" cy="102" r="22" fill="#fff"/><circle cx="228" cy="102" r="22" fill="#fff"/>
      <ellipse cx="180" cy="194" rx="82" ry="92" fill="#fff"/>
      <circle cx="150" cy="164" r="7" fill="#14161a" stroke="none"/><circle cx="210" cy="164" r="7" fill="#14161a" stroke="none"/>
      <ellipse cx="180" cy="224" rx="18" ry="26" fill="#fff"/>`
  }
];

// 8. LERNE LEICHTES MALEN (Dragon-Ball & Manga Konstruktionshilfen -> 111)
const LERNEN_MOTIFS = [
  {
    name: 'Dragon-Ball Kopf & Stachelhaar (Konstruktion)',
    tags: 'lernen dragonball goku kopf konstruktion schritte',
    svg: `<circle cx="180" cy="164" r="64" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M180 78v204M96 164h168M124 200h112" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M116 164c0 46 28 84 64 96 36-12 64-50 64-96" stroke-width="3.6"/>
      <path d="M116 144l-42-28 38-18-32-32 48 6 14-42 26 36 32-38-4 44 50-16-24 38 48 8-42 28"/>
      <path d="M132 162l34 10m62-10l-34 10"/>`
  },
  {
    name: 'Dragon-Ball Augen zeichnen (Schritt-für-Schritt)',
    tags: 'lernen augen dragonball manga schritte',
    svg: `<rect x="64" y="132" width="96" height="58" stroke-dasharray="6 5" stroke="#4b5563"/>
      <rect x="200" y="132" width="96" height="58" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M64 132l96 24-12 34-76-8zm232 0l-96 24 12 34 76-8z" stroke-width="4"/>
      <ellipse cx="112" cy="164" rx="10" ry="13" fill="#14161a" stroke="none"/>
      <ellipse cx="248" cy="164" rx="10" ry="13" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Manga-Körper Proportionen (Kampf-Pose)',
    tags: 'lernen körper anatomie manga schritte',
    svg: `<circle cx="180" cy="76" r="28" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M180 104v124M126 132h108M144 228h72" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M126 132l54 96 54-96zM144 228l-18 98m90-98l18 98M126 132l-36 74m144-74l36 74"/>`
  },
  {
    name: 'Grundform Katze (Kreis-Methode)',
    tags: 'lernen katze kreis einfach',
    svg: `<circle cx="180" cy="144" r="56" stroke-dasharray="7 6" stroke="#4b5563"/>
      <ellipse cx="180" cy="248" rx="48" ry="62" stroke-dasharray="7 6" stroke="#4b5563"/>
      <path d="M132 106l-14-38 38 22c16-4 32-4 48 0l38-22-14 38"/>
      <circle cx="160" cy="144" r="5" fill="#14161a" stroke="none"/><circle cx="200" cy="144" r="5" fill="#14161a" stroke="none"/>
      <path d="M174 162l6 6 6-6"/>`
  },
  {
    name: 'Einfache Blume (Hilfskreis)',
    tags: 'lernen blume schritte',
    svg: `<circle cx="180" cy="160" r="28" fill="#fff"/>
      <circle cx="180" cy="160" r="88" stroke-dasharray="7 6" stroke="#4b5563"/>
      <path d="M180 72c22 20 22 44 0 60-22-16-22-40 0-60zm0 116c22 16 22 40 0 60-22-20-22-44 0-60zM92 160c20-22 44-22 60 0-16 22-40 22-60 0zm116 0c16-22 40-22 60 0-20 22-44 22-60 0z"/>
      <path d="M180 248v64"/>`
  },
  {
    name: '3D-Würfel & Perspektive',
    tags: 'lernen würfel perspektive',
    svg: `<rect x="108" y="136" width="112" height="112" fill="#fff"/>
      <path d="M108 136l46-44h112v112l-46 44m46-156l-46 44"/>
      <path d="M154 92v112h112M108 248l46-44" stroke-dasharray="6 6" stroke="#4b5563"/>`
  },
  {
    name: 'Kampf-Faust (Block-Methode)',
    tags: 'lernen hand faust manga dragonball',
    svg: `<rect x="116" y="126" width="128" height="106" rx="18" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M116 176v-36h32v36m0-42h32v42m0-42h32v42m0-34h32v34M116 176l46 28h64l18-28"/>
      <path d="M138 232v64m84-64v64"/>`
  },
  {
    name: 'Drachenkopf (Grundformen)',
    tags: 'lernen drache kopf dragonball',
    svg: `<circle cx="154" cy="176" r="46" stroke-dasharray="6 5" stroke="#4b5563"/>
      <rect x="184" y="152" width="84" height="44" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M126 144l-32-44 46 26 28-36 14 36 86 24-12 24-56 4 44 26-26 18-68-14"/>`
  },
  {
    name: 'Einfaches Schwert in Perspektive',
    tags: 'lernen schwert waffe',
    svg: `<path d="M180 42v264M116 226h128" stroke-dasharray="6 5" stroke="#4b5563"/>
      <path d="M168 64l12-22 12 22v162h-24z" fill="#fff"/>
      <rect x="128" y="226" width="104" height="16" fill="#fff"/>
      <rect x="172" y="242" width="16" height="52" fill="#fff"/>`
  },
  {
    name: 'Leichter Dinosaurier',
    tags: 'lernen dino',
    svg: `<ellipse cx="168" cy="214" rx="68" ry="44" stroke-dasharray="6 6" stroke="#4b5563"/>
      <path d="M220 194c14-36 16-78 4-106 8-14 34-12 42 6 8 18-16 26-22 26 2 34 8 68 8 106v62h-30v-32h-48v32h-30v-44c-26 6-52 0-72-18"/>
      <circle cx="246" cy="96" r="4" fill="#14161a" stroke="none"/>`
  },
  {
    name: 'Vogel aus Ovalen',
    tags: 'lernen vogel oval',
    svg: `<ellipse cx="164" cy="198" rx="58" ry="38" stroke-dasharray="6 6" stroke="#4b5563"/>
      <circle cx="220" cy="144" r="28" stroke-dasharray="6 6" stroke="#4b5563"/>
      <path d="M106 198l-46-20 26 32m162-66l24-4-20 16m-72 80v44m22-44v44"/>`
  },
  {
    name: 'Rakete mit Achse',
    tags: 'lernen rakete',
    svg: `<path d="M180 62c36 42 46 98 38 168h-76c-8-70 2-126 38-168z" fill="#fff"/>
      <path d="M180 62v218" stroke-dasharray="6 6" stroke="#4b5563"/>
      <circle cx="180" cy="144" r="20" fill="#fff"/>
      <path d="M142 194l-32 42h32m76-42l32 42h-32M158 230l22 52 22-52"/>`
  },
  {
    name: 'Sportwagen (Grundformen)',
    tags: 'lernen auto',
    svg: `<rect x="64" y="182" width="232" height="62" rx="18" fill="#fff"/>
      <path d="M108 182l32-54h88l32 54" fill="#fff"/>
      <circle cx="118" cy="244" r="26" fill="#fff"/><circle cx="242" cy="244" r="26" fill="#fff"/>`
  },
  {
    name: 'Fisch aus zwei Bögen',
    tags: 'lernen fisch',
    svg: `<path d="M84 180c56-64 134-64 190 0-56 64-134 64-190 0z" fill="#fff"/>
      <path d="M84 180l-42-42v84z" fill="#fff"/>
      <path d="M84 180h190" stroke-dasharray="6 6" stroke="#4b5563"/>
      <circle cx="234" cy="168" r="6" fill="#14161a" stroke="none"/>`
  }
];

// 9. BILDER FÜR DEIN ZIMMER (Wandbilder & Dragon-Ball / Anime Poster -> 111)
const ZIMMER_MOTIFS = [
  {
    name: 'Dragon-Ball Poster Silhouette mit Aura',
    tags: 'zimmer poster dragonball goku wandbild',
    svg: `<rect x="44" y="28" width="272" height="304" rx="10" fill="#fff"/>
      <circle cx="180" cy="174" r="96" stroke-width="2.5"/>
      <path d="M132 138l-28-14 22-14-18-22 32 4 6-24 20 20 22-20 6 24 32-4-18 22 22 14-28 14" fill="#fff"/>
      <path d="M150 138v42c0 24 14 42 30 48 16-6 30-24 30-48v-42z" fill="#fff"/>
      <path d="M138 228l-22 86h128l-22-86z" fill="#fff"/>`
  },
  {
    name: 'Japanische Welle Medaillon',
    tags: 'welle japan poster wandbild',
    svg: `<circle cx="180" cy="180" r="118" fill="#fff"/>
      <path d="M68 206c34-66 96-84 138-46 20 18 14 48-12 52-18 2-32-14-20-28"/>
      <path d="M66 238c52-24 106-14 156 10 24 12 48 10 70-4"/>`
  },
  {
    name: 'Sonne & Mond Line-Art Poster',
    tags: 'sonne mond poster zimmer',
    svg: `<circle cx="180" cy="180" r="108" fill="#fff"/>
      <path d="M180 72v216M180 112a68 68 0 0 0 0 136"/>
      <path d="M180 54v-24m0 300v-24M54 180H30m300 0h-24"/>`
  },
  {
    name: 'Geometrisches Mandala',
    tags: 'mandala muster wandbild',
    svg: `<circle cx="180" cy="180" r="118" fill="#fff"/>
      <circle cx="180" cy="180" r="72"/><circle cx="180" cy="180" r="28"/>
      <path d="M180 62l34 118-34 118-34-118z"/><path d="M62 180l118-34 118 34-118 34z"/>`
  },
  {
    name: 'Berg-Medaillon für die Wand',
    tags: 'berge medaillon poster',
    svg: `<circle cx="180" cy="180" r="118" fill="#fff"/>
      <path d="M72 224l64-92 44 58 38-68 68 102"/>
      <circle cx="222" cy="112" r="18" fill="#fff"/>`
  },
  {
    name: 'Minimalistisches One-Line Porträt',
    tags: 'one line gesicht poster kunst',
    svg: `<path d="M134 94c56-16 98 22 92 86-4 44-28 84-62 94l-14 42" stroke-width="5"/>
      <path d="M132 144c14-10 30-10 42 0m24 0c12-10 26-10 36 0M176 144l-8 46 18 6M156 226c16 8 32 8 44-2"/>`
  },
  {
    name: 'Katana & Kirschblüten Poster',
    tags: 'katana schwert kirschblüten japan poster',
    svg: `<rect x="48" y="34" width="264" height="292" rx="10" fill="#fff"/>
      <path d="M96 276L264 84" stroke-width="5"/>
      <circle cx="216" cy="136" r="20" fill="#fff"/><circle cx="152" cy="212" r="16" fill="#fff"/>`
  },
  {
    name: 'Botanischer Bogen',
    tags: 'botanik bogen poster',
    svg: `<path d="M84 312V168a96 96 0 0 1 192 0v144z" fill="#fff"/>
      <path d="M180 296V122m0 120l-42-34m42 6l42-34m-42-18l-36-28m36 2l36-28"/>`
  },
  {
    name: 'Sternbild Großer Bär',
    tags: 'sternbild himmel poster',
    svg: `<path d="M72 146l48-18 46 22 44 30 62-14 14 48-64 10-12-44"/>
      <circle cx="72" cy="146" r="6" fill="#fff"/><circle cx="120" cy="128" r="6" fill="#fff"/>
      <circle cx="166" cy="150" r="6" fill="#fff"/><circle cx="210" cy="180" r="7" fill="#fff"/>
      <circle cx="272" cy="166" r="6" fill="#fff"/><circle cx="286" cy="214" r="6" fill="#fff"/>`
  },
  {
    name: 'Traumfänger Wanddeko',
    tags: 'traumfänger boho poster',
    svg: `<circle cx="180" cy="144" r="76" fill="#fff"/>
      <path d="M180 68l54 114-108 0zM180 220l54-114H126z"/>
      <path d="M180 220v92m-46-102v76m92-76v76"/>`
  },
  {
    name: 'Schmetterlinge im Flug',
    tags: 'schmetterlinge poster',
    svg: `<path d="M116 122c-26-26-54 6-34 32 14 16 34 8 34-32zm0 0c26-26 54 6 34 32-14 16-34 8-34-32z" fill="#fff"/>
      <path d="M236 184c-28-28-58 6-36 36 14 18 36 8 36-36zm0 0c28-28 58 6 36 36-14 18-36 8-36-36z" fill="#fff"/>
      <path d="M158 258c-22-22-46 4-28 28 12 14 28 6 28-28zm0 0c22-22 46 4 28 28-12 14-28 6-28-28z" fill="#fff"/>`
  },
  {
    name: 'Kosmische Mondphasen',
    tags: 'mondphasen poster',
    svg: `<circle cx="180" cy="90" r="24" fill="#fff"/>
      <circle cx="180" cy="180" r="28" fill="#fff"/>
      <circle cx="180" cy="270" r="24" fill="#fff"/>
      <path d="M180 66v228" stroke-dasharray="4 6"/>`
  },
  {
    name: 'Blumenvase Stillleben',
    tags: 'vase blumen poster',
    svg: `<path d="M148 176h64l-14 28c26 24 30 68 10 98h-56c-20-30-16-74 10-98z" fill="#fff"/>
      <path d="M180 176V94m-18 82l-34-66m52 66l34-66"/>
      <circle cx="180" cy="84" r="18" fill="#fff"/><circle cx="122" cy="102" r="14" fill="#fff"/><circle cx="238" cy="102" r="14" fill="#fff"/>`
  },
  {
    name: 'Schallplatte & Musik',
    tags: 'musik schallplatte poster',
    svg: `<circle cx="180" cy="180" r="102" fill="#fff"/>
      <circle cx="180" cy="180" r="32" fill="#fff"/>
      <circle cx="180" cy="180" r="8" fill="#14161a"/>
      <path d="M116 144a72 72 0 0 1 92-28m36 96a72 72 0 0 1-92 28"/>`
  }
];

function buildCategoryTemplates(catId, catName, motifs, targetCount) {
  const list = [];
  for (let i = 0; i < targetCount; i++) {
    const motif = motifs[i % motifs.length];
    const variantIdx = Math.floor(i / motifs.length);
    const style = STYLE_VARIATIONS[variantIdx % STYLE_VARIATIONS.length];
    const mirror = variantIdx >= STYLE_VARIATIONS.length;
    const inner = mirror
      ? `<g transform="translate(360 0) scale(-1 1)">${motif.svg}</g>`
      : motif.svg;
    const title = variantIdx === 0
      ? motif.name
      : `${motif.name} · ${style.label}${mirror ? ' (gespiegelt)' : ''}`;
    list.push({
      id: `${catId}-${i + 1}`,
      categoryId: catId,
      categoryName: catName,
      title,
      tags: `${catName.toLowerCase()} ${motif.tags} ${style.label.toLowerCase()}`,
      svg: svgDoc(style.wrap(inner))
    });
  }
  return list;
}

export const CATEGORIES = [
  {
    id: 'manga',
    name: 'Manga',
    subtitle: 'Dragon Ball, Naruto, One Piece, Demon Slayer, Jujutsu Kaisen & My Hero Academia',
    count: 112,
    searchQuery: 'dragon ball goku vegeta coloring page line art',
    searchQueries: [
      'dragon ball goku vegeta coloring page line art',
      'naruto uzumaki sasuke coloring page line art',
      'one piece monkey d luffy zoro coloring page line art',
      'demon slayer tanjiro nezuko coloring page line art',
      'jujutsu kaisen gojo coloring page line art',
      'my hero academia deku coloring page line art'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Helden',
        queries: [
          'dragon ball goku vegeta coloring page line art',
          'naruto uzumaki sasuke coloring page line art',
          'one piece monkey d luffy zoro coloring page line art',
          'demon slayer tanjiro nezuko coloring page line art',
          'jujutsu kaisen gojo coloring page line art',
          'my hero academia deku coloring page line art'
        ]
      },
      { label: 'Dragon Ball', q: 'dragon ball goku vegeta coloring page line art' },
      { label: 'Naruto', q: 'naruto sasuke kakashi coloring page line art' },
      { label: 'One Piece', q: 'one piece luffy zoro chopper coloring page line art' },
      { label: 'Demon Slayer', q: 'demon slayer tanjiro nezuko coloring page line art' },
      { label: 'Jujutsu Kaisen', q: 'jujutsu kaisen gojo itadori coloring page line art' },
      { label: 'My Hero Academia', q: 'my hero academia deku bakugo coloring page line art' },
      { label: 'Pokémon & Sailor Moon', q: 'pokemon pikachu sailor moon coloring page line art' }
    ],
    iconSvg: svgDoc(MANGA_MOTIFS[0].svg)
  },
  {
    id: 'tiere',
    name: 'Tiere',
    subtitle: 'Tiere im Manga-, Anime-, Pokémon- & Studio-Ghibli-Stil zum Abpausen',
    count: 111,
    searchQuery: 'anime wolf manga line art coloring page',
    searchQueries: [
      'anime wolf manga line art coloring page',
      'pokemon pikachu charizard eevee coloring page line art',
      'studio ghibli totoro cat bus line art coloring page',
      'anime tiger dragon cat line art coloring page'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Tiere',
        queries: [
          'anime wolf manga line art coloring page',
          'pokemon pikachu charizard eevee coloring page line art',
          'studio ghibli totoro cat bus line art coloring page',
          'anime tiger dragon cat line art coloring page'
        ]
      },
      { label: 'Anime Wölfe & Raubkatzen', q: 'anime wolf tiger lion line art coloring page' },
      { label: 'Pokémon-Wesen', q: 'pokemon pikachu charizard eevee coloring page line art' },
      { label: 'Klassische Tier-Skizzen', q: 'tiere realistisch line art malvorlage' }
    ],
    iconSvg: svgDoc(TIERE_MOTIFS[0].svg)
  },
  {
    id: 'fantasie',
    name: 'Fantasie',
    subtitle: 'Drachen, Schwertkämpfer & Magie in verschiedenen Manga-Stilen',
    count: 111,
    searchQuery: 'anime dragon warrior sword line art coloring page',
    searchQueries: [
      'dragon ball shenron dragon coloring page line art',
      'anime fantasy warrior sword line art coloring page',
      'demon slayer katana water dragon coloring page line art',
      'pokemon legendary dragon rayquaza coloring page line art'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Fantasie',
        queries: [
          'dragon ball shenron dragon coloring page line art',
          'anime fantasy warrior sword line art coloring page',
          'demon slayer katana water dragon coloring page line art',
          'pokemon legendary dragon rayquaza coloring page line art'
        ]
      },
      { label: 'Drachen & Shenlong', q: 'dragon anime shenron line art coloring page' },
      { label: 'Schwertkämpfer & Katana', q: 'anime sword warrior katana line art coloring page' },
      { label: 'Einhörner & Phönix', q: 'anime unicorn phoenix line art coloring page' }
    ],
    iconSvg: svgDoc(FANTASIE_MOTIFS[0].svg)
  },
  {
    id: 'landschaften',
    name: 'Landschaften',
    subtitle: 'Anime-Welten im Ghibli-, Naruto-, One-Piece- & Japan-Manga-Stil',
    count: 111,
    searchQuery: 'japanese anime landscape temple torii line art coloring page',
    searchQueries: [
      'japanese anime landscape temple torii line art coloring page',
      'studio ghibli scenery nature line art coloring page',
      'naruto konoha village mountain coloring page line art',
      'one piece pirate ship sea line art coloring page'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Welten',
        queries: [
          'japanese anime landscape temple torii line art coloring page',
          'studio ghibli scenery nature line art coloring page',
          'naruto konoha village mountain coloring page line art',
          'one piece pirate ship sea line art coloring page'
        ]
      },
      { label: 'Ghibli & Japan-Berge', q: 'japanese anime landscape temple torii line art coloring page' },
      { label: 'One-Piece-Schiffe & Meer', q: 'one piece going merry sunny ship coloring page line art' },
      { label: 'Wasserfall & Wald', q: 'anime forest waterfall line art coloring page' }
    ],
    iconSvg: svgDoc(LANDSCHAFTEN_MOTIFS[0].svg)
  },
  {
    id: 'haeuser',
    name: 'Häuser',
    subtitle: 'Tempel, Kame House, Ghibli-Häuschen & Manga-Architektur',
    count: 111,
    searchQuery: 'japanese anime temple house line art coloring page',
    searchQueries: [
      'japanese anime temple house line art coloring page',
      'dragon ball kame house capsule corp coloring page',
      'studio ghibli house cottage line art coloring page',
      'anime japanese street shop line art coloring page'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Häuser',
        queries: [
          'japanese anime temple house line art coloring page',
          'dragon ball kame house capsule corp coloring page',
          'studio ghibli house cottage line art coloring page',
          'anime japanese street shop line art coloring page'
        ]
      },
      { label: 'Japan-Tempel & Dojos', q: 'japanese temple pagoda anime line art coloring page' },
      { label: 'Kame House & Sci-Fi', q: 'dragon ball kame house capsule corp coloring page' },
      { label: 'Ghibli-Häuschen & Burgen', q: 'studio ghibli house castle line art coloring page' }
    ],
    iconSvg: svgDoc(HAEUSER_MOTIFS[0].svg)
  },
  {
    id: 'natur',
    name: 'Natur (Pflanzen)',
    subtitle: 'Kirschblüten, Bonsai & Pflanzen im japanischen Manga-Stil',
    count: 111,
    searchQuery: 'japanese cherry blossom sakura anime line art coloring page',
    searchQueries: [
      'japanese cherry blossom sakura anime line art coloring page',
      'bonsai tree japanese ink line art coloring page',
      'anime flowers lotus rose line art coloring page',
      'studio ghibli forest plants line art coloring page'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Pflanzen',
        queries: [
          'japanese cherry blossom sakura anime line art coloring page',
          'bonsai tree japanese ink line art coloring page',
          'anime flowers lotus rose line art coloring page',
          'studio ghibli forest plants line art coloring page'
        ]
      },
      { label: 'Kirschblüten (Sakura)', q: 'japanese cherry blossom sakura anime line art coloring page' },
      { label: 'Bonsai & Bambus', q: 'bonsai bamboo japanese line art coloring page' },
      { label: 'Blumen & Rosen', q: 'anime flowers rose lotus line art coloring page' }
    ],
    iconSvg: svgDoc(NATUR_MOTIFS[0].svg)
  },
  {
    id: 'suesse-tiere',
    name: 'Süße Tiere',
    subtitle: 'Kawaii-Chibi-Tiere, Chopper, Pikachu & Ghibli-Begleiter',
    count: 111,
    searchQuery: 'cute kawaii anime cat puppy animal coloring page line art',
    searchQueries: [
      'cute kawaii anime cat puppy animal coloring page line art',
      'pokemon cute pikachu eevee coloring page line art',
      'one piece tony tony chopper cute coloring page line art',
      'studio ghibli totoro cute coloring page line art'
    ],
    subTopics: [
      {
        label: 'Alle süßen Manga-Tiere',
        queries: [
          'cute kawaii anime cat puppy animal coloring page line art',
          'pokemon cute pikachu eevee coloring page line art',
          'one piece tony tony chopper cute coloring page line art',
          'studio ghibli totoro cute coloring page line art'
        ]
      },
      { label: 'Kawaii Katzen & Hunde', q: 'cute kawaii anime cat puppy animal coloring page line art' },
      { label: 'Chopper & Pokémon', q: 'one piece chopper pikachu cute coloring page line art' },
      { label: 'Ghibli & Dragon-Ball Tierchen', q: 'totoro puar korin cute coloring page line art' }
    ],
    iconSvg: svgDoc(SUESSE_TIERE_MOTIFS[0].svg)
  },
  {
    id: 'lernen',
    name: 'Lerne leichtes Malen',
    subtitle: 'Schritt-für-Schritt Anleitungen für alle bekannten Manga-Stile',
    count: 111,
    searchQuery: 'how to draw anime manga eyes face step by step',
    searchQueries: [
      'how to draw goku dragon ball step by step',
      'how to draw naruto luffy step by step',
      'how to draw anime manga eyes face step by step',
      'how to draw demon slayer tanjiro chibi step by step'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Anleitungen',
        queries: [
          'how to draw goku dragon ball step by step',
          'how to draw naruto luffy step by step',
          'how to draw anime manga eyes face step by step',
          'how to draw demon slayer tanjiro chibi step by step'
        ]
      },
      { label: 'Dragon Ball lernen', q: 'how to draw goku dragon ball step by step' },
      { label: 'Naruto & One Piece lernen', q: 'how to draw naruto luffy one piece step by step' },
      { label: 'Manga-Köpfe & Augen', q: 'how to draw anime manga face eyes step by step' }
    ],
    iconSvg: svgDoc(LERNEN_MOTIFS[0].svg)
  },
  {
    id: 'zimmer',
    name: 'Bilder für dein Zimmer',
    subtitle: 'Poster-Motive aus Dragon Ball, One Piece, Naruto, Demon Slayer & Ghibli',
    count: 111,
    searchQuery: 'anime manga dragon hero poster line art coloring page',
    searchQueries: [
      'dragon ball poster coloring page line art',
      'one piece luffy zoro poster coloring page line art',
      'naruto demon slayer poster coloring page line art',
      'studio ghibli anime aesthetic line art coloring page'
    ],
    subTopics: [
      {
        label: 'Alle Manga-Poster',
        queries: [
          'dragon ball poster coloring page line art',
          'one piece luffy zoro poster coloring page line art',
          'naruto demon slayer poster coloring page line art',
          'studio ghibli anime aesthetic line art coloring page'
        ]
      },
      { label: 'Dragon Ball Poster', q: 'dragon ball poster coloring page line art' },
      { label: 'One Piece & Naruto Poster', q: 'one piece naruto poster coloring page line art' },
      { label: 'Demon Slayer & Ghibli', q: 'demon slayer studio ghibli poster coloring page line art' }
    ],
    iconSvg: svgDoc(ZIMMER_MOTIFS[0].svg)
  }
];

export const ALL_TEMPLATES = [
  ...buildCategoryTemplates('manga', 'Manga', MANGA_MOTIFS, 112),
  ...buildCategoryTemplates('tiere', 'Tiere', TIERE_MOTIFS, 111),
  ...buildCategoryTemplates('fantasie', 'Fantasie', FANTASIE_MOTIFS, 111),
  ...buildCategoryTemplates('landschaften', 'Landschaften', LANDSCHAFTEN_MOTIFS, 111),
  ...buildCategoryTemplates('haeuser', 'Häuser', HAEUSER_MOTIFS, 111),
  ...buildCategoryTemplates('natur', 'Natur (Pflanzen)', NATUR_MOTIFS, 111),
  ...buildCategoryTemplates('suesse-tiere', 'Süße Tiere', SUESSE_TIERE_MOTIFS, 111),
  ...buildCategoryTemplates('lernen', 'Lerne leichtes Malen', LERNEN_MOTIFS, 111),
  ...buildCategoryTemplates('zimmer', 'Bilder für dein Zimmer', ZIMMER_MOTIFS, 111)
];

export function searchLocalTemplates(query) {
  const words = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2);
  if (!words.length) return [];

  const scored = [];
  for (const tpl of ALL_TEMPLATES) {
    const hay = `${tpl.title.toLowerCase()} ${tpl.tags}`;
    let score = 0;
    for (const w of words) {
      if (hay.includes(w)) score += 1;
    }
    if (score > 0) scored.push({ tpl, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 24).map(x => x.tpl);
}
