// Woorden voor beginnende lezers (groep 3), opgedeeld in klanken, met een plaatje.
window.WORDS = [
  // niveau 1: drie klanken, korte klinkers en makkelijke tweeklanken
  ['v|i|s', '🐟'], ['k|a|t', '🐱'], ['b|u|s', '🚌'], ['aa|p', '🐒'], ['k|oe', '🐄'], ['p|e|n', '🖊️'], ['b|a|l', '⚽'], ['k|i|p', '🐔'],
  ['b|e|d', '🛏️'], ['ui|l', '🦉'], ['v|o|s', '🦊'], ['b|ij', '🐝'], ['s|o|k', '🧦'], ['j|a|s', '🧥'], ['p|e|t', '🧢'], ['m|u|g', '🦟'],
  ['r|a|t', '🐀'], ['z|o|n', '☀️'], ['ij|s', '🍦'], ['ei', '🥚'], ['ee|n|d', '🦆'], ['r|o|k', '👗'], ['t|o|l', '🪀'], ['m|o|l', '🐹'],
  // niveau 2: vier klanken of lange klanken
  ['b|oo|m', '🌳'], ['m|aa|n', '🌙'], ['r|oo|s', '🌹'], ['h|o|n|d', '🐶'], ['m|ui|s', '🐭'], ['s|t|e|r', '⭐'], ['p|ee|r', '🍐'], ['b|oo|t', '⛵'],
  ['h|ui|s', '🏠'], ['n|eu|s', '👃'], ['v|oe|t', '🦶'], ['k|aa|s', '🧀'], ['m|e|l|k', '🥛'], ['b|oe|k', '📖'], ['k|l|o|k', '⏰'], ['l|a|m|p', '💡'],
  ['d|eu|r', '🚪'], ['w|o|l|k', '☁️'], ['v|uu|r', '🔥'], ['b|e|r|g', '⛰️'], ['h|aa|s', '🐇'], ['b|ee|r', '🐻'], ['s|l|a|k', '🐌'], ['z|ee', '🌊'],
  ['h|a|n|d', '✋'], ['b|ij|l', '🪓'], ['t|a|n|d', '🦷'], ['g|r|a|s', '🌱'], ['k|r|aa|n', '🚰'], ['z|w|aa|n', '🦢'],
  // niveau 3: langere woorden
  ['f|ie|t|s', '🚲'], ['t|r|ei|n', '🚂'], ['s|ch|i|p', '🚢'], ['t|aa|r|t', '🎂'], ['a|p|e|l', '🍎'], ['d|r|ui|f', '🍇'], ['k|i|kk|er', '🐸'],
  ['v|l|i|n|d|er', '🦋'], ['r|a|k|e|t', '🚀'], ['l|ee|uw', '🦁'], ['s|l|eu|t|el', '🔑'], ['r|e|g|e|n', '🌧️'], ['p|i|z|z|a', '🍕'], ['b|a|n|aa|n', '🍌'],
  ['w|o|r|t|el', '🥕'], ['p|i|n|g|ui|n', '🐧'], ['d|r|aa|k', '🐉'], ['k|r|oo|n', '👑'], ['g|i|t|aa|r', '🎸'], ['r|o|b|o|t', '🤖']
].map(([k, e], i) => ({klank: k.split('|'), w: k.replace(/\|/g, ''), e, lv: i < 24 ? 0 : i < 54 ? 1 : 2}));
window.RHYMES = [
  ['maan', 'baan', 'haan', 'kraan', 'zwaan'], ['kat', 'mat', 'rat', 'gat', 'lat'], ['boom', 'room', 'stroom', 'zoom'],
  ['kip', 'tip', 'wip', 'schip', 'slip'], ['bol', 'mol', 'rol', 'tol', 'hol'], ['huis', 'muis', 'luis', 'kruis', 'thuis'],
  ['beer', 'peer', 'veer', 'keer', 'meer'], ['sok', 'rok', 'klok', 'blok', 'hok'], ['pen', 'ben', 'hen', 'ren'],
  ['roos', 'doos', 'boos', 'poos'], ['paal', 'zaal', 'taal', 'kaal', 'maal'], ['vis', 'mis', 'bis', 'fris'],
  ['bed', 'net', 'pet', 'zet'], ['zon', 'ton', 'bon', 'won'], ['hand', 'band', 'zand', 'land', 'rand'], ['bus', 'kus', 'dus', 'mus']
];
