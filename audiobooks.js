export const AUDIOBOOK_CATEGORIES = [
  {
    id: 'harry-potter',
    icon: '⚡',
    name: 'Harry Potter (Alle 7 Teile)',
    subtitle: 'Alle 7 Bände · Gelesen von Rufus Beck (komplett)',
    count: 7,
    searchQuery: 'Harry Potter Rufus Beck komplett Hörbuch Hörspiel deutsch'
  },
  {
    id: 'drei-fragezeichen',
    icon: '❓',
    name: 'Die drei ???',
    subtitle: 'Kult-Detektive aus Rocky Beach',
    count: 155,
    searchQuery: 'Die drei Fragezeichen Hörspiel deutsch'
  },
  {
    id: 'tkkg',
    icon: '🕵️',
    name: 'TKKG',
    subtitle: 'Tim, Karl, Klößchen & Gaby ermitteln',
    count: 110,
    searchQuery: 'TKKG Hörspiel deutsch'
  },
  {
    id: 'fuenf-freunde',
    icon: '🧭',
    name: 'Fünf Freunde',
    subtitle: 'Abenteuer von Julian, Dick, Anne, George & Timmy',
    count: 100,
    searchQuery: 'Fünf Freunde Hörspiel deutsch'
  },
  {
    id: 'kinder',
    icon: '🎈',
    name: 'Bibi, Benjamin & Co.',
    subtitle: 'Familien- & Kinderhörspiele',
    count: 100,
    searchQuery: 'Bibi Blocksberg Benjamin Blümchen Hörspiel'
  },
  {
    id: 'klassiker',
    icon: '📚',
    name: 'Märchen & Klassiker',
    subtitle: 'Von Momo & Hobbit bis Märchen & Greg',
    count: 130,
    searchQuery: 'Märchen Hörspiel Klassiker deutsch komplett'
  },
  {
    id: 'krimi',
    icon: '🔍',
    name: 'Krimi & Mystery',
    subtitle: 'Grusel, Detektive & Thriller',
    count: 100,
    searchQuery: 'Krimi Mystery Hörspiel deutsch komplett'
  },
  {
    id: 'fantasy',
    icon: '🐉',
    name: 'Fantasy & Sci-Fi',
    subtitle: 'Percy Jackson, Narnia, Star Wars & mehr',
    count: 110,
    searchQuery: 'Fantasy Hörspiel Hörbuch deutsch komplett'
  },
  {
    id: 'podcasts',
    icon: '🎙️',
    name: 'Beliebte Podcasts',
    subtitle: 'Comedy, Wissen, True Crime & Kreatives',
    count: 138,
    searchQuery: 'Podcast deutsch ganze Folge'
  }
];

const HARRY_POTTER_ITEMS = [
  ['Harry Potter 1 – und der Stein der Weisen', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und der Stein der Weisen Rufus Beck komplett Hörbuch'],
  ['Harry Potter 2 – und die Kammer des Schreckens', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und die Kammer des Schreckens Rufus Beck komplett Hörbuch'],
  ['Harry Potter 3 – und der Gefangene von Askaban', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und der Gefangene von Askaban Rufus Beck komplett Hörbuch'],
  ['Harry Potter 4 – und der Feuerkelch', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und der Feuerkelch Rufus Beck komplett Hörbuch'],
  ['Harry Potter 5 – und der Orden des Phönix', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und der Orden des Phönix Rufus Beck komplett Hörbuch'],
  ['Harry Potter 6 – und der Halbblutprinz', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und der Halbblutprinz Rufus Beck komplett Hörbuch'],
  ['Harry Potter 7 – und die Heiligtümer des Todes', 'Gelesen von Rufus Beck · Ganzes Hörspiel', 'Harry Potter und die Heiligtümer des Todes Rufus Beck komplett Hörbuch']
];

const DDF_TITLES = [
  'Der Super-Papagei', 'Der Phantomsee', 'Der Karpatenhund', 'Die schwarze Katze', 'Der Fluch des Rubins',
  'Der sprechende Totenkopf', 'Der unheimliche Drache', 'Der grüne Geist', 'Die rätselhaften Bilder', 'Die flüsternde Mumie',
  'Das Gespensterschloss', 'Der seltsame Wecker', 'Der lachende Schatten', 'Das Bergmonster', 'Der rasende Löwe',
  'Der Zauberspiegel', 'Die gefährliche Erbschaft', 'Die Geisterinsel', 'Der Teufelsberg', 'Die flammende Spur',
  'Der tanzende Teufel', 'Der verschwundene Schatz', 'Das Aztekenschwert', 'Die silberne Spinne', 'Die singende Schlange',
  'Die Silbermine', 'Der magische Kreis', 'Der Doppelgänger', 'Die bedrohte Ranch', 'Das Riff der Haie',
  'Das Narbengesicht', 'Der Ameisenmensch', 'Der rote Pirat', 'Der Höhlenmensch', 'Der heimliche Hehler',
  'Der Super-Wal', 'Die Automafia', 'Der unsichtbare Gegner', 'Die Perlenvögel', 'Der gestohlene Preis',
  'Das Volk der Winde', 'Der weinende Sarg', 'Der höllische Werwolf', 'Der gestohlene Pokal', 'Das Gold der Wikinger',
  'Der schrullige Millionär', 'Der giftige Gockel', 'Die gefährlichen Fässer', 'Die Comic-Diebe', 'Der verschwundene Filmstar',
  'Musikpiraten', 'Die Musik des Teufels', 'Der verrückte Maler', 'Gefahr im Verzug', 'Gekaufte Spieler',
  'Angriff der Computer-Viren', 'Tatort Zirkus', 'Der Schatz im Bergsee', 'Giftiges Wasser', 'Dopingmixer',
  'Die Rache des Tigers', 'Spuk im Hotel', 'Fußball-Gangster', 'Geisterstadt', 'Diamantenschmuggel',
  'Die Schattenmänner', 'Geheimnis der Särge', 'Der Schatz der Mönche', 'Späte Rache', 'Schüsse aus dem Dunkel',
  'Die verschwundene Seglerin', 'Dreckiger Deal', 'Poltergeist', 'Das leere Grab', 'Die Spur des Raben',
  'Stimmen aus dem Nichts', 'Pistenteufel', 'Das brennende Schwert', 'Im Bann des Voodoo', 'Geheimakte Ufo',
  'Verdeckte Fouls', 'Die Karten des Bösen', 'Meuterei auf hoher See', 'Musik des Teufels – Special', 'Feuerturm',
  'Nacht in Angst', 'Wolfsgesicht', 'Vampir im Internet', 'Tödliche Spur', 'Der Feuerteufel',
  'Labyrinth der Götter', 'Todesflug', 'Das Erbe des Meisterdiebs', 'Das schwarze Monster', 'Botschaft von Geisterhand',
  'Der rote Rächer', 'Insektenstachel', 'Tal des Schreckens', 'Rufmord', 'Toteninsel',
  'Das Hexen-Handy', 'Doppelte Täuschung', 'Gift per E-Mail', 'Vampire der Nacht', 'Der Nebelberg',
  'Der Mann ohne Kopf', 'Der Schatz der Mönche II', 'Die sieben Tore', 'Gefährliches Quiz', 'Panik im Park',
  'Die Höhle des Grauens', 'Schlucht der Dämonen', 'Das Auge des Drachen', 'Die Villa der Toten', 'Auf tödlichem Kurs',
  'Codename: Cobra', 'Der finstere Rivale', 'Das düstere Vermächtnis', 'Der geheime Schlüssel', 'Der schwarze Skorpion',
  'Spur ins Nichts', 'Der Geisterzug', 'Fußballfieber', 'Geister-Canyon', 'Feuermond',
  'Schwarze Madonna', 'Schwarze Sonne', 'Haus des Schreckens', 'SMS aus dem Grab', 'Fluch des Drachen',
  'Pfad der Angst', 'Spuk im Netz', 'Fels der Dämonen', 'Die drei Tag', 'Schatten über Hollywood',
  'Feuer im Kopf', 'Der Eisenmann', 'Tödliches Eis', 'Das blaue Biest', 'Im Schatten des Giganten'
];

const TKKG_BASES = [
  'Die Jagd nach den Millionendieben', 'Der blinde Hellseher', 'Das leere Grab im Moor', 'Das Paket mit dem Totenkopf',
  'Das Phantom auf dem Feuerstuhl', 'Angst in der 9a', 'Rätsel um die alte Villa', 'Auf der Spur der Vogeljäger',
  'Abenteuer im Ferienlager', 'Alarm im Zirkus Sarasani', 'Die Falschmünzer vom Mäuseweg', 'Nachts, wenn der Feuerteufel kommt',
  'Die Bettelmönche aus Atlantis', 'Der Schlangenmensch', 'Ufos in Bad Finkenstein', 'X7 antwortet nicht',
  'Die Doppelgängerin', 'Hexenjagd in Lerchenbach', 'Der Schatz in der Drachenhöhle', 'Das Geheimnis der chinesischen Vase',
  'Die Rache des Bombenlegers', 'In den Klauen des Tigers', 'Kampf der Spione', 'Gefährliche Diamanten',
  'Die Nacht des Überfalls', 'Das Geiseldrama', 'Banditen im Palasthotel', 'Verrat im Höllental',
  'Hundespur im Schnee', 'Die Mafia kommt zur Geisterstunde', 'Die Entführung in der Mondscheingasse', 'Todesfracht im Jaguar',
  'Wer raubte das Millionenpferd?', 'Vampir der Autobahn', 'Im Schatten des Dämons', 'Terror aus dem Zwischenreich',
  'Drachenauge', 'Das Geschenk des Bösen', 'Im Schloss der Teufelsbrut', 'Der Dieb, der nicht schlafen kann',
  'Der Diamant im Bauch der Kobra', 'Die Schatzsucher-Mafia', 'Spion im Internat', 'Ein Schatz wird ausgebuddelt',
  'Das Rätsel der alten Uhr', 'Der Unsichtbare', 'Alarm auf der Geisterbahn', 'Der letzte Schuss',
  'Das Geheimnis des alten Turms', 'Die Nacht der weißen Eule', 'Schüsse in der Nebelnacht', 'Der falsche Kapitän',
  'Die Spur führt ans Meer', 'Razzia im Hafen', 'Gefahr im Tunnel', 'Der verschwundene Professor',
  'Das Testament des Grafen', 'Der Mann mit der schwarzen Maske', 'Die Geheimbotschaft', 'Das unheimliche Moor',
  'Raubzug am Fluss', 'Die falschen Freunde', 'Rätsel im Stadtpark', 'Sturm auf der Burg',
  'Geheimnisvolle Spuren', 'Die Stimme im Funk', 'Der Schatz der Silberinsel', 'Nachtflug ins Ungewisse'
];

const FF_BASES = [
  'erforschen die Schatzinsel', 'auf neuen Abenteuern', 'auf geheimnisvollen Spuren', 'auf Schmugglerjagd',
  'beim Wanderzirkus', 'auf der Felseninsel', 'im Zeltlager', 'geraten in Schwierigkeiten',
  'helfen ihrem Kameraden', 'auf großer Fahrt', 'und das Burgverlies', 'und der Zauberer',
  'auf der Gespensterinsel', 'wittern ein Geheimnis', 'und das Geisterhaus', 'machen eine Entdeckung',
  'im Alten Turm', 'und das verschwundene Mädchen', 'und die Jagd nach den Pferdedieben', 'und der Alte Leuchtturm',
  'im Nebel', 'und das Rätsel der Unterwasserhöhle', 'und der Schatz der Tempelritter', 'und das Geheimnis der Pyramide',
  'und die rätselhafte Karte', 'und das verlassene Schloss', 'und die geheimnisvolle Truhe', 'und die Nacht am Moor',
  'und das Geisterschiff', 'und der verschwundene Brief', 'und der falsche Schatzsucher', 'und die Höhle der Schmuggler',
  'und das Geheimnis der Mühle', 'und das verbotene Tal', 'und die Spur im Wald', 'und die Insel der Geheimnisse',
  'und der schwarze Kater', 'und das alte Kloster', 'und das Rätsel um den Kompass', 'und der verlorene Ring',
  'im Schneesturm', 'und die geheimen Gänge', 'und der geheimnisvolle Turm', 'und das versunkene Boot',
  'und der Schatten am Fenster', 'und die Stimme aus der Höhle', 'und die Ferien am See', 'und das Rätsel der Burg',
  'und der rätselhafte Besucher', 'und der Sturm über Kirrin'
];

const KINDER_SERIES = [
  ['Bibi Blocksberg', 'Hexe & Kartoffelbrei'],
  ['Benjamin Blümchen', 'Neustädter Zoo'],
  ['Bibi & Tina', 'Martinshof'],
  ['Die drei !!!', 'Kim, Franzi & Marie'],
  ['Conni', 'Alltagsabenteuer'],
  ['Der kleine Drache Kokosnuss', 'Dracheninsel'],
  ['WAS IST WAS', 'Wissen für Entdecker'],
  ['Die Punkies', 'Musik & Freundschaft'],
  ['Checker Tobi', 'Wissens-Hörspiele'],
  ['Willi wills wissen', 'Neugier & Welt']
];

const KINDER_EPISODES = [
  'Hexerei im Park', 'Der Zoo-Ausflug', 'Das Geheimnis des Reiterhofs', 'Spur im Schulhof', 'Ferien am Meer',
  'Der große Zauberwettbewerb', 'Ein Tag im Museum', 'Die geheime Schatzkarte', 'Das Rätsel der alten Scheune', 'Nachts im Zeltlager'
];

const KLASSIKER_CORE = [
  ['Momo (Michael Ende)', 'Klassiker · Graue Herren', 'Momo Hörspiel Hörbuch deutsch'],
  ['Die unendliche Geschichte', 'Phantásien · Klassiker', 'Die unendliche Geschichte Hörspiel'],
  ['Krabat (Otfried Preußler)', 'Jugendklassiker', 'Krabat Hörspiel deutsch komplett'],
  ['Tintenherz (Cornelia Funke)', 'Fantasy-Klassiker', 'Tintenherz Hörbuch deutsch'],
  ['Der Hobbit (J. R. R. Tolkien)', 'Mittelerde · Abenteuer', 'Der Hobbit Hörspiel deutsch'],
  ['Der Herr der Ringe – Die Gefährten', 'Mittelerde · Teil 1', 'Herr der Ringe Hörspiel deutsch'],
  ['Der Herr der Ringe – Die zwei Türme', 'Mittelerde · Teil 2', 'Herr der Ringe Die zwei Türme Hörspiel'],
  ['Der Herr der Ringe – Die Rückkehr des Königs', 'Mittelerde · Teil 3', 'Herr der Ringe Rückkehr des Königs Hörspiel'],
  ['Die Känguru-Chroniken', 'Kult-Satire', 'Die Känguru Chroniken Hörbuch'],
  ['Gregs Tagebuch – Von Idioten umzingelt', 'Humor & Schule', 'Gregs Tagebuch Hörbuch deutsch'],
  ['Ronja Räubertochter', 'Astrid Lindgren', 'Ronja Räubertochter Hörspiel'],
  ['Die Brüder Löwenherz', 'Astrid Lindgren', 'Die Brüder Löwenherz Hörspiel'],
  ['Pippi Langstrumpf', 'Astrid Lindgren', 'Pippi Langstrumpf Hörspiel deutsch'],
  ['Der kleine Prinz', 'Weltliteratur', 'Der kleine Prinz Hörspiel Hörbuch'],
  ['Die Schule der magischen Tiere', 'Beliebte Buchreihe', 'Die Schule der magischen Tiere Hörbuch'],
  ['Das fliegende Klassenzimmer', 'Erich Kästner', 'Das fliegende Klassenzimmer Hörspiel'],
  ['Emil und die Detektive', 'Erich Kästner', 'Emil und die Detektive Hörspiel'],
  ['Das doppelte Lottchen', 'Erich Kästner', 'Das doppelte Lottchen Hörspiel'],
  ['Die Schatzinsel', 'Abenteuer-Klassiker', 'Die Schatzinsel Hörspiel deutsch'],
  ['In 80 Tagen um die Welt', 'Jules Verne', 'In 80 Tagen um die Welt Hörspiel']
];

const MAERCHEN_TITLES = [
  'Rotkäppchen', 'Hänsel und Gretel', 'Schneewittchen', 'Aschenputtel', 'Rapunzel',
  'Dornröschen', 'Rumpelstilzchen', 'Frau Holle', 'Der Froschkönig', 'Die Bremer Stadtmusikanten',
  'Der gestiefelte Kater', 'Das tapfere Schneiderlein', 'Tischlein deck dich', 'Jorinde und Joringel', 'Die Goldene Gans',
  'Der Wolf und die sieben Geißlein', 'Brüderchen und Schwesterchen', 'König Drosselbart', 'Die Sterntaler', 'Schneeweißchen und Rosenrot',
  'Die kleine Meerjungfrau', 'Die Schneekönigin', 'Das hässliche Entlein', 'Des Kaisers neue Kleider', 'Die Prinzessin auf der Erbse',
  'Aladin und die Wunderlampe', 'Sindbad der Seefahrer', 'Ali Baba und die vierzig Räuber', 'Der Kalif Storch', 'Das kalte Herz'
];

const KRIMI_SERIES = [
  ['Sherlock Holmes', 'Baker Street 221B'],
  ['John Sinclair', 'Geisterjäger'],
  ['Agatha Christie', 'Klassischer Krimi'],
  ['Edgar Allan Poe', 'Mystery & Gänsehaut'],
  ['Gruselkabinett', 'Düstere Klassiker'],
  ['Gabriel Burns', 'Mystery-Thriller'],
  ['Die drei ??? Kids', 'Krimifälle'],
  ['Professor van Dusen', 'Denkmaschine'],
  ['Inspektor Barnaby', 'Dorfkrimi'],
  ['Pater Brown', 'Kriminalfälle']
];

const KRIMI_CASES = [
  'Der Hund von Baskerville', 'Das Zeichen der Vier', 'Die verschwundene Kutsche', 'Mord im Nebel', 'Die geheimnisvolle Villa',
  'Das Rätsel des roten Briefes', 'Die Spur im Schnee', 'Schatten im Herrenhaus', 'Der Mann im grauen Mantel', 'Das Geheimnis von Mitternacht'
];

const FANTASY_SERIES = [
  ['Percy Jackson', 'Götter & Olymp'],
  ['Warrior Cats', 'Clan-Abenteuer'],
  ['Woodwalkers', 'Gestaltwandler'],
  ['Die Chroniken von Narnia', 'Magischer Schrank'],
  ['Eragon', 'Drachenreiter'],
  ['Die Tribute von Panem', 'Dystopie'],
  ['Star Wars', 'Galaxis-Hörspiele'],
  ['Perry Rhodan', 'Sci-Fi-Klassiker'],
  ['Die Zwerge', 'High Fantasy'],
  ['Artemis Fowl', 'Magie & Technik']
];

const FANTASY_SUBTITLES = [
  'Die Prophezeiung', 'Das verborgene Reich', 'Aufbruch ins Unbekannte', 'Das alte Artefakt', 'Schatten über dem Land',
  'Die Feuerprobe', 'Bündnis der Helden', 'Der Sturm erwacht', 'Ruf der Sterne', 'Das Finale'
];

const PODCAST_SHOWS = [
  ['Gemischtes Hack', 'Comedy & Alltag', 'Gemischtes Hack Podcast Folge'],
  ['Fest & Flauschig', 'Unterhaltung & Talk', 'Fest und Flauschig Podcast'],
  ['Baywatch Berlin', 'Comedy & Medien', 'Baywatch Berlin Podcast Folge'],
  ['Hobbylos', 'Comedy & Geschichten', 'Hobbylos Podcast Folge'],
  ['ZEIT Verbrechen', 'True Crime', 'ZEIT Verbrechen Podcast Folge'],
  ['Mordlust', 'True Crime & Recht', 'Mordlust Podcast ganze Folge'],
  ['Quarks Science Cops', 'Wissenschaft & Mythen', 'Quarks Science Cops Podcast'],
  ['Lanz & Precht', 'Gesellschaft & Diskussion', 'Lanz und Precht Podcast'],
  ['Kaulitz Hills', 'Talk & Showbiz', 'Kaulitz Hills Podcast'],
  ['Dick & Doof', 'Comedy & Unterhaltung', 'Dick und Doof Podcast'],
  ['Wissen Weekly', 'Wissen & Forschung', 'Wissen Weekly Podcast'],
  ['Geschichten aus der Geschichte', 'Historische Highlights', 'Geschichten aus der Geschichte Podcast'],
  ['Eine Stunde History', 'Geschichte kompakt', 'Eine Stunde History Podcast'],
  ['Hörsaal – Deutschlandfunk Nova', 'Spannende Vorträge', 'Hörsaal Podcast'],
  ['Faking Hitler', 'Story-Podcast', 'Faking Hitler Podcast'],
  ['Die Nervigen', 'Humor & Alltag', 'Die Nervigen Podcast'],
  ['Manga & Anime Talk', 'Zeichnen & Serien', 'Anime Manga Podcast deutsch'],
  ['Kreativ & Zeichenstudio', 'Tipps für Künstler', 'Zeichnen Lernen Podcast deutsch'],
  ['Entspannt Einschlafen', 'Ruhige Geschichten', 'Einschlaf Podcast Geschichten deutsch'],
  ['Wissenschaft im Brennpunkt', 'Fakten & Zukunft', 'Wissenschaft Podcast deutsch'],
  ['Kurzgesagt – Dinge erklärt', 'Wissen & Universum', 'Kurzgesagt deutsch Podcast'],
  ['Hotel Matze', 'Tiefe Gespräche', 'Hotel Matze Podcast'],
  ['Alles gesagt?', 'Lange Interviews', 'Alles gesagt Podcast'],
  ['Sternengeschichten', 'Astronomie & All', 'Sternengeschichten Podcast'],
  ['True Crime Germany', 'Echte Kriminalfälle', 'True Crime Germany Podcast'],
  ['Verbrechen der Vergangenheit', 'Kriminalgeschichte', 'Verbrechen der Vergangenheit Podcast']
];

const PODCAST_ANGLES = [
  'Beliebte Folge', 'Spezial-Ausgabe', 'Zum Zeichnen & Zuhören', 'Neueste Empfehlung', 'Fan-Favorit'
];

function buildCatalog() {
  const out = [];
  let seq = 1;
  const pushItem = (categoryId, categoryName, title, subtitle, query, kind) => {
    out.push({
      id: `ab-${seq++}`,
      categoryId,
      categoryName,
      title,
      subtitle,
      query,
      kind
    });
  };

  // 1) Harry Potter: exakt 7 komplette Teile (gelesen von Rufus Beck)
  for (const [title, sub, q] of HARRY_POTTER_ITEMS) {
    pushItem('harry-potter', 'Harry Potter (Alle 7 Teile)', title, sub, q, 'hörspiel');
  }

  // 2) Die drei ???: 155 Exemplare
  for (let i = 0; i < 155; i++) {
    const title = DDF_TITLES[i % DDF_TITLES.length];
    pushItem(
      'drei-fragezeichen',
      'Die drei ???',
      `Die drei ??? – ${title}`,
      `Folge ${i + 1} · Rocky Beach`,
      `Die drei Fragezeichen ${title} Hörspiel`,
      'hörspiel'
    );
  }

  // 3) TKKG: 110 Exemplare
  for (let i = 0; i < 110; i++) {
    const base = TKKG_BASES[i % TKKG_BASES.length];
    const title = i < TKKG_BASES.length ? `TKKG – ${base}` : `TKKG Klassiker – ${base} (Fall ${i + 1})`;
    pushItem(
      'tkkg',
      'TKKG',
      title,
      `TKKG-Fall ${i + 1}`,
      `TKKG ${base} Hörspiel`,
      'hörspiel'
    );
  }

  // 4) Fünf Freunde: 100 Exemplare
  for (let i = 0; i < 100; i++) {
    const base = FF_BASES[i % FF_BASES.length];
    const title = i < FF_BASES.length ? `Fünf Freunde ${base}` : `Fünf Freunde (Klassiker) ${base} – Teil ${i - FF_BASES.length + 2}`;
    pushItem(
      'fuenf-freunde',
      'Fünf Freunde',
      title,
      `Abenteuer ${i + 1}`,
      `Fünf Freunde ${base} Hörspiel`,
      'hörspiel'
    );
  }

  // 5) Kinder- & Familienhörspiele: 100 Exemplare
  for (let i = 0; i < 100; i++) {
    const [series, desc] = KINDER_SERIES[i % KINDER_SERIES.length];
    const ep = KINDER_EPISODES[Math.floor(i / KINDER_SERIES.length) % KINDER_EPISODES.length];
    pushItem(
      'kinder',
      'Bibi, Benjamin & Co.',
      `${series} – ${ep}`,
      desc,
      `${series} ${ep} Hörspiel deutsch`,
      'hörspiel'
    );
  }

  // 6) Märchen & Klassiker: 130 Exemplare
  for (const [title, sub, q] of KLASSIKER_CORE) {
    pushItem('klassiker', 'Märchen & Klassiker', title, sub, q, 'hörspiel');
  }
  for (let i = 0; i < 110; i++) {
    const m = MAERCHEN_TITLES[i % MAERCHEN_TITLES.length];
    const variant = i < MAERCHEN_TITLES.length ? 'Original-Märchenhörspiel' : i < 60 ? 'Klassische Lesung' : i < 90 ? 'Abendgeschichte zum Malen' : 'Nacht-Edition';
    pushItem(
      'klassiker',
      'Märchen & Klassiker',
      `${m} (${variant})`,
      'Märchen & Klassiker',
      `${m} Märchen Hörspiel deutsch`,
      'hörspiel'
    );
  }

  // 7) Krimi & Mystery: 100 Exemplare
  for (let i = 0; i < 100; i++) {
    const [series, desc] = KRIMI_SERIES[i % KRIMI_SERIES.length];
    const c = KRIMI_CASES[Math.floor(i / KRIMI_SERIES.length) % KRIMI_CASES.length];
    pushItem(
      'krimi',
      'Krimi & Mystery',
      `${series} – ${c}`,
      desc,
      `${series} ${c} Hörspiel deutsch`,
      'hörspiel'
    );
  }

  // 8) Fantasy & Sci-Fi: 110 Exemplare
  for (let i = 0; i < 110; i++) {
    const [series, desc] = FANTASY_SERIES[i % FANTASY_SERIES.length];
    const sub = FANTASY_SUBTITLES[Math.floor(i / FANTASY_SERIES.length) % FANTASY_SUBTITLES.length];
    pushItem(
      'fantasy',
      'Fantasy & Sci-Fi',
      `${series} – ${sub}`,
      desc,
      `${series} Hörspiel Hörbuch deutsch`,
      'hörbuch'
    );
  }

  // 9) Beliebte Podcasts: 138 Exemplare
  for (let i = 0; i < 138; i++) {
    const [show, desc, q] = PODCAST_SHOWS[i % PODCAST_SHOWS.length];
    const angle = PODCAST_ANGLES[Math.floor(i / PODCAST_SHOWS.length) % PODCAST_ANGLES.length];
    pushItem(
      'podcasts',
      'Beliebte Podcasts',
      `${show} – ${angle}`,
      desc,
      `${q} ${i < PODCAST_SHOWS.length ? '' : Math.floor(i / PODCAST_SHOWS.length) + 1}`.trim(),
      'podcast'
    );
  }

  return out;
}

export const ALL_AUDIOBOOKS = buildCatalog();

export function searchLocalAudiobooks(rawQuery, limit = 60) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return ALL_AUDIOBOOKS.slice(0, limit);
  const terms = q.split(/\s+/).filter(Boolean);
  const matches = [];
  for (const item of ALL_AUDIOBOOKS) {
    const hay = `${item.title} ${item.subtitle} ${item.categoryName} ${item.kind}`.toLowerCase();
    if (terms.every(t => hay.includes(t))) {
      matches.push(item);
      if (matches.length >= limit) break;
    }
  }
  return matches;
}
