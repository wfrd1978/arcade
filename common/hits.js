// Feitelijke gegevens: titel, artiest, jaar van uitbrengen (single). Geen songteksten.
window.HITS = [
  // Nederlands
  ['Venus', 'Shocking Blue', 1969, 1], ['Radar Love', 'Golden Earring', 1973, 1], ['Ding-a-dong', 'Teach-In', 1975, 1],
  ['Zij gelooft in mij', 'André Hazes', 1981, 1], ['Dromen zijn bedrog', 'Marco Borsato', 1994, 1], ['Het is een nacht', 'Guus Meeuwis', 1995, 1],
  ['15 miljoen mensen', 'Fluitsma & Van Tijn', 1996, 1], ['Bloed, zweet en tranen', 'André Hazes', 2002, 1], ['Mag ik dan bij jou', 'Claudia de Breij', 2011, 1],
  ['Calm After the Storm', 'The Common Linnets', 2014, 1], ['Zoutelande', 'BLØF & Geike Arnaert', 2017, 1], ['Arcade', 'Duncan Laurence', 2019, 1],
  ['Europapa', 'Joost Klein', 2024, 1],
  // Internationaal
  ['Yesterday', 'The Beatles', 1965, 0], ['Hey Jude', 'The Beatles', 1968, 0], ['Imagine', 'John Lennon', 1971, 0], ['Waterloo', 'ABBA', 1974, 0],
  ['Bohemian Rhapsody', 'Queen', 1975, 0], ['Dancing Queen', 'ABBA', 1976, 0], ['Africa', 'Toto', 1982, 0], ['Billie Jean', 'Michael Jackson', 1983, 0],
  ['Take On Me', 'a-ha', 1985, 0], ["Livin' on a Prayer", 'Bon Jovi', 1986, 0], ['Smells Like Teen Spirit', 'Nirvana', 1991, 0],
  ['I Will Always Love You', 'Whitney Houston', 1992, 0], ['Wonderwall', 'Oasis', 1995, 0], ['Wannabe', 'Spice Girls', 1996, 0],
  ['My Heart Will Go On', 'Céline Dion', 1997, 0], ['...Baby One More Time', 'Britney Spears', 1998, 0], ['Believe', 'Cher', 1998, 0],
  ['Crazy in Love', 'Beyoncé', 2003, 0], ['Seven Nation Army', 'The White Stripes', 2003, 0], ['Toxic', 'Britney Spears', 2004, 0],
  ["Hips Don't Lie", 'Shakira', 2006, 0], ['Umbrella', 'Rihanna', 2007, 0], ['Poker Face', 'Lady Gaga', 2008, 0], ['Viva la Vida', 'Coldplay', 2008, 0],
  ['Rolling in the Deep', 'Adele', 2010, 0], ['Someone Like You', 'Adele', 2011, 0], ['Gangnam Style', 'PSY', 2012, 0], ['Happy', 'Pharrell Williams', 2013, 0],
  ['Uptown Funk', 'Mark Ronson & Bruno Mars', 2014, 0], ['Shape of You', 'Ed Sheeran', 2017, 0], ['Despacito', 'Luis Fonsi & Daddy Yankee', 2017, 0],
  ['Shallow', 'Lady Gaga & Bradley Cooper', 2018, 0], ['Bad Guy', 'Billie Eilish', 2019, 0], ['Blinding Lights', 'The Weeknd', 2019, 0],
  ['Levitating', 'Dua Lipa', 2020, 0], ['As It Was', 'Harry Styles', 2022, 0], ['Flowers', 'Miley Cyrus', 2023, 0]
].map(([t, a, y, nl]) => ({t, a, y, nl: !!nl}));

window.FILMS = [
  ['Star Wars', 1977, 'film'], ['E.T.', 1982, 'film'], ['Back to the Future', 1985, 'film'], ['Flodder', 1986, 'nl'], ['Jurassic Park', 1993, 'film'],
  ['The Lion King', 1994, 'film'], ['Toy Story', 1995, 'film'], ['Titanic', 1997, 'film'], ['Abeltje', 1998, 'nl'], ['Kruimeltje', 1999, 'nl'],
  ['Shrek', 2001, 'film'], ['Harry Potter en de Steen der Wijzen', 2001, 'film'], ['Finding Nemo', 2003, 'film'], ['Pluk van de Petteflet', 2004, 'nl'],
  ['Alles is liefde', 2007, 'nl'], ['Oorlogswinter', 2008, 'nl'], ['Frozen', 2013, 'film'], ['Spijt!', 2013, 'nl'], ['Paddington', 2014, 'film'],
  ['Friends (eerste aflevering)', 1994, 'serie'], ['The Office (Amerikaanse versie, start)', 2005, 'serie'], ['Modern Family (start)', 2009, 'serie'],
  ['The Simpsons (start als serie)', 1989, 'serie'], ['SpongeBob SquarePants (start)', 1999, 'serie'], ['Stranger Things (start)', 2016, 'serie'],
  ['Goede tijden, slechte tijden (start)', 1990, 'nl'], ['Baantjer (start)', 1995, 'nl'], ['Wie is de Mol? (start)', 1999, 'nl'],
  ['Flikken Maastricht (start)', 2007, 'nl'], ['Heel Holland Bakt (start)', 2013, 'nl'], ['De Luizenmoeder (start)', 2018, 'nl'],
  ['Het Klokhuis (start)', 1988, 'nl'], ['Jeugdjournaal (start)', 1981, 'nl']
].map(([t, y, k]) => ({t, y, k}));

// Quizvragen met feiten over series en films (geen citaten, geen beelden).
window.TVQ = [
  {q: 'In welke stad speelt Friends zich af?', a: 'New York', o: ['Los Angeles', 'Chicago', 'Boston'], s: 'serie'},
  {q: 'Hoeveel seizoenen heeft Friends?', a: '10', o: ['6', '8', '12'], s: 'serie'},
  {q: 'Hoe heet het koffietentje waar de vrienden in Friends vaak zitten?', a: 'Central Perk', o: ['Coffee Corner', 'The Daily Cup', 'Bean Street'], s: 'serie'},
  {q: 'Hoeveel hoofdpersonen zijn er in Friends?', a: '6', o: ['4', '5', '8'], s: 'serie'},
  {q: 'Wat verkoopt het bedrijf in The Office (VS)?', a: 'Papier', o: ['Computers', 'Auto\'s', 'Speelgoed'], s: 'serie'},
  {q: 'Hoe heet het bedrijf in The Office (VS)?', a: 'Dunder Mifflin', o: ['Wernham Hogg', 'Initech', 'Sterling Cooper'], s: 'serie'},
  {q: 'In welke stad staat het kantoor van The Office (VS)?', a: 'Scranton', o: ['Boston', 'Denver', 'Seattle'], s: 'serie'},
  {q: 'In welke stad woont de familie van Modern Family?', a: 'Los Angeles', o: ['New York', 'Miami', 'Chicago'], s: 'serie'},
  {q: 'Hoeveel seizoenen heeft Modern Family?', a: '11', o: ['7', '9', '13'], s: 'serie'},
  {q: 'Hoe heet de achternaam van Phil en Claire in Modern Family?', a: 'Dunphy', o: ['Pritchett', 'Geller', 'Scott'], s: 'serie'},
  {q: 'In welk stadje speelt Stranger Things zich af?', a: 'Hawkins', o: ['Springfield', 'Riverdale', 'Scranton'], s: 'serie'},
  {q: 'In welke stad wonen The Simpsons?', a: 'Springfield', o: ['Hawkins', 'Quahog', 'South Park'], s: 'serie'},
  {q: 'In wat voor huis woont SpongeBob?', a: 'Een ananas', o: ['Een kokosnoot', 'Een schelp', 'Een steen'], s: 'serie'},
  {q: 'Hoe heet de stad onder water waar SpongeBob woont?', a: 'Bikini Bottom', o: ['Atlantis', 'Coral City', 'Deep Bay'], s: 'serie'},
  {q: 'Wat moeten de kandidaten in Wie is de Mol? ontdekken?', a: 'Wie de saboteur is', o: ['Wie het snelst is', 'Wie het best kookt', 'Wie de schat heeft'], s: 'nl'},
  {q: 'Wat doen de kandidaten in Heel Holland Bakt?', a: 'Bakken', o: ['Zingen', 'Dansen', 'Tuinieren'], s: 'nl'},
  {q: 'Waar speelt De Luizenmoeder zich af?', a: 'Op een basisschool', o: ['In een ziekenhuis', 'Op een boerderij', 'Op een camping'], s: 'nl'},
  {q: 'In welke stad werken de rechercheurs van Flikken Maastricht?', a: 'Maastricht', o: ['Utrecht', 'Groningen', 'Eindhoven'], s: 'nl'},
  {q: 'Over welk onderwerp gaat Het Klokhuis?', a: 'Uitleg over van alles', o: ['Alleen over klokken', 'Sportwedstrijden', 'Kookrecepten'], s: 'nl'},
  {q: 'Welke afkorting gebruiken veel mensen voor Goede tijden, slechte tijden?', a: 'GTST', o: ['GTSL', 'GSTT', 'TGST'], s: 'nl'},
  {q: 'Welke Nederlandse film gaat over een familie die in een nette wijk komt wonen?', a: 'Flodder', o: ['Kruimeltje', 'Abeltje', 'Spijt!'], s: 'nl'},
  {q: 'In welke film reist een liftbediende mee in een vliegende lift?', a: 'Abeltje', o: ['Kruimeltje', 'Pluk van de Petteflet', 'Flodder'], s: 'nl'},
  {q: 'In Pluk van de Petteflet rijdt Pluk in een...', a: 'Kraanwagen', o: ['Brandweerauto', 'Bus', 'Tractor'], s: 'nl'},
  {q: 'Welke film was de eerste lange film die helemaal met de computer is gemaakt?', a: 'Toy Story', o: ['Shrek', 'Finding Nemo', 'Frozen'], s: 'film'},
  {q: 'Wat voor dier is Nemo?', a: 'Een clownvis', o: ['Een haai', 'Een schildpad', 'Een dolfijn'], s: 'film'},
  {q: 'Wat voor wezen is Shrek?', a: 'Een oger (reus)', o: ['Een draak', 'Een trol onder een brug', 'Een tovenaar'], s: 'film'},
  {q: 'Uit welk land komt Paddington Beer?', a: 'Peru', o: ['Canada', 'Engeland', 'Australië'], s: 'film'},
  {q: 'Welk dier is Simba in The Lion King?', a: 'Een leeuw', o: ['Een tijger', 'Een cheeta', 'Een panter'], s: 'film'},
  {q: 'Op welk eiland leven de dinosaurussen in Jurassic Park?', a: 'Isla Nublar', o: ['Skull Island', 'Isla Sorna', 'Cocos Island'], s: 'film'},
  {q: 'Waarmee reist Marty in Back to the Future door de tijd?', a: 'Een auto', o: ['Een telefooncel', 'Een raket', 'Een trein'], s: 'film'}
];

// Emoji-raadsels: eigen omschrijvingen met emoji (k: kids/serie/alles).
window.EMOJI = [
  ['🦁👑🌅', 'The Lion King', 'kids'], ['🤠🚀🧸', 'Toy Story', 'kids'], ['🐠🔍🌊', 'Finding Nemo', 'kids'], ['❄️👭⛄', 'Frozen', 'kids'],
  ['🐻🍊🧥', 'Paddington', 'kids'], ['🟢👹🫏👸', 'Shrek', 'kids'], ['🎈🏠👴', 'Up', 'kids'], ['🏎️⚡🏁', 'Cars', 'kids'],
  ['🐀👨‍🍳🇫🇷', 'Ratatouille', 'kids'], ['🐼🥋🥟', 'Kung Fu Panda', 'kids'], ['😀😢😡🧠', 'Inside Out', 'kids'], ['💀🎸🌼', 'Coco', 'kids'],
  ['🦸‍♂️👨‍👩‍👧‍👦💥', 'The Incredibles', 'kids'], ['🦁🦓🦒🐧🚢', 'Madagascar', 'kids'], ['🐿️🌰❄️🦣', 'Ice Age', 'kids'], ['🌊🛶🐔🌺', 'Moana', 'kids'],
  ['🧽🍍🌊', 'SpongeBob SquarePants', 'serie'], ['🍩🟡🏠', 'The Simpsons', 'serie'], ['☕🛋️👫👬', 'Friends', 'serie'], ['📄🏢🤓', 'The Office', 'serie'],
  ['🚲🔦👾🎄', 'Stranger Things', 'serie'], ['👨‍👩‍👧‍👦🏡🎥', 'Modern Family', 'serie'], ['🎂👩‍🍳🇳🇱', 'Heel Holland Bakt', 'serie'], ['🕵️❓🗺️', 'Wie is de Mol?', 'serie'],
  ['🚓🏰🇳🇱', 'Flikken Maastricht', 'serie'], ['🍏📺💡', 'Het Klokhuis', 'serie'], ['🏫👩‍👧📱', 'De Luizenmoeder', 'serie'],
  ['⭐⚔️🚀', 'Star Wars', 'alles'], ['👽🚲🌕', 'E.T.', 'alles'], ['🚗⚡⏰', 'Back to the Future', 'alles'], ['🦖🏝️🚙', 'Jurassic Park', 'alles'],
  ['🚢🧊💔', 'Titanic', 'alles'], ['🧙‍♂️⚡🦉', 'Harry Potter', 'alles'], ['🚜🐦🏢', 'Pluk van de Petteflet', 'alles'], ['🛗☁️👦', 'Abeltje', 'alles'],
  ['👨‍👩‍👧‍👦🏚️🍺', 'Flodder', 'alles']
].map(([e, t, k]) => ({e, t, k}));

// Uitbeelden: titels die je zonder woorden kunt nadoen.
window.CHARADE = ['Frozen', 'Toy Story', 'The Lion King', 'Finding Nemo', 'Shrek', 'Paddington', 'Up', 'Cars', 'Ratatouille', 'Kung Fu Panda', 'Ice Age', 'Madagascar',
  'Moana', 'Coco', 'Star Wars', 'Jurassic Park', 'Titanic', 'E.T.', 'Harry Potter', 'Back to the Future', 'SpongeBob', 'The Simpsons', 'Friends', 'Heel Holland Bakt',
  'Wie is de Mol?', 'Het Klokhuis', 'Pluk van de Petteflet', 'Abeltje', 'Kruimeltje', 'Flodder', 'Stranger Things', 'The Incredibles', 'Inside Out', 'Spider-Man',
  'Batman', 'Pinokkio', 'Sneeuwwitje', 'Assepoester', 'Peter Pan', 'Robin Hood', 'De Kleine Zeemeermin', 'Jungle Book', 'King Kong', 'Mary Poppins', 'Superman',
  'Dumbo', 'Bambi', 'De Wizard of Oz', 'Pippi Langkous', 'Nijntje', 'Dikkie Dik', 'Bob de Bouwer', 'Paw Patrol', 'Peppa Pig', 'Brandweerman Sam'];
