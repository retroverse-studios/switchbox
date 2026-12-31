// Makes site/games.json, and a label picture for each cartridge all in site/labels.jpg, from the games on
// RetroVerse 2600's page (../2600/index.html) and the list below, which says where each ROM is.
// A game with several ROMs becomes several cartridges. Needs ImageMagick for the pictures.
import fs from 'node:fs';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
const at = (p) => new URL('../../' + p, import.meta.url), page = fs.readFileSync(at('2600/index.html'), 'utf8');
const text = (s) => (s ?? '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&rsquo;|&#39;/g, "'").replace(/\s+/g, ' ').trim();
const D = 'https://deep-six.retroverse.studio/', K = 'https://keepers.retroverse.studio/', S = 'https://stellasevolution.retroverse.studio/downloads/', dive = (id, n, name, line) => ({ id, name, line, set: 'deep-six', rom: `${D}${id}/${id}.bin`, page: `${D}${id}/`, art: `deep-six/games/${n}-${id}/art/box-front.png` });
const keep = (id, bin) => ({ id: 'keepers-' + id, set: 'keepers', rom: `${K}${id}/${bin}.bin` });
// One entry for each game on the page: its cartridges. `set` puts a cartridge in a drawer with the others of its set; the drawers' names are in src/shelves.js.
// A game that is still "on the way" is left out unless it has an entry here. `art` is a picture in the game's own project; without it, the page's screenshot is used.
const CARTS = {
  'Last Spur': [{ id: 'last-spur', rom: 'last-spur.bin' }],
  'Dot & Dash: The Open World': [{ id: 'dot-and-dash-open-world', rom: 'open-world.bin', page: 'https://dot-and-dash.retroverse.studio/' }],
  'Dot & Dash': [{ id: 'dot-and-dash', rom: 'dot-and-dash.bin', page: 'https://dot-and-dash.retroverse.studio/', art: 'dot-and-dash/site/assets/label.jpg' }],
  'The Deep Six': [dive('soundings', '01', 'Soundings', 'Take a submarine down a trench you can only see by sonar, to a hatch in the sea floor.'), dive('downclimb', '02', 'Downclimb', 'Climb down a shaft under the sea floor for the shovel the diggers left, hanging ropes as you go, then climb back out.'), dive('undercut', '03', 'Undercut', 'Dig a thousand rows down through earth that keeps every tunnel you cut, with boulders over your head and the roof creeping down.'), dive('piton', '04', 'Piton', 'Cross a ring of 255 chambers on a rope, with no jump button.'), { ...dive('rail-ghost', '05', 'Rail Ghost', 'Ride a mine cart through the dark with a lantern burning down and a ghost cart closing in.'), rom: D + 'rail-ghost/railghost.bin' }, dive('cloudbase', '06', 'Cloudbase', 'Climb out of a gorge under a paraglider, finding rising air you cannot see by the sound of a variometer.')],
  'Wake Diver': [{ id: 'wake-diver', rom: 'wake-diver.bin', art: 'wake-diver/site/art/box-front.jpg' }],
  'Phosphor Deep': [{ id: 'phosphor-deep', rom: 'downloads/phosphor-deep-prototype-11.bin' }],
  'Please Go On': [{ id: 'please-go-on', rom: 'downloads/please-go-on.bin', art: 'please-go-on/assets/extra-label.jpg' }],
  'Many Worlds': [{ id: 'many-worlds', rom: 'downloads/many-worlds.bin', art: 'many-worlds/assets/print/label.jpg' }],
  "Stella's Evolution": [{ id: 'stella-was-alone', name: 'Stella Was Alone', line: 'Stella wakes alone, a red rectangle in a black room. She can walk and she can jump.', players: '1', rom: S + 'stella-was-alone-v1.0-rc3.bin', art: 'stellas-evolution/games/01-stella-was-alone/art/box-front.png' }, { id: 'stella-was-together', name: 'Stella Was Together', line: 'Stella and Alex meet Marcus, a blue square who fits where the others cannot. Three friends, and rooms that need them all.', rom: S + 'stella-was-together-v1.0-rc3.bin', art: 'stellas-evolution/games/02-stella-was-together/art/box-front.png' }],
  'Still Life': [{ id: 'still-life', rom: 'downloads/still-life-v1.1-rc1.bin' }],
  'B3/S23': [{ id: 'b3s23', rom: 'downloads/b3s23-v1.1-rc6.bin', art: 'b3s23/docs/img/box-front.jpg' }],
  Agar: [{ id: 'agar', rom: 'downloads/agar-v0.5.bin' }],
  'Hands-on AI Lab': [{ id: 'hands-on-ai-lab', set: 'labs', rom: 'downloads/hands-on-ai-lab.bin' }],
  'Hands-on Security Lab': [{ id: 'hands-on-security-lab', set: 'labs', rom: 'downloads/hands-on-security-lab.bin' }],
  'Hands-on Algorithms Lab': [{ id: 'hands-on-algorithms-lab', set: 'labs', rom: 'downloads/hands-on-algorithms-lab.bin' }],
  'Hands-on CA Lab': [{ id: 'hands-on-ca-lab', set: 'labs', rom: 'downloads/hands-on-ca-lab.bin', art: 'hands-on-ca-lab/print/hands-on-ca-lab-label.png' }],
  'Spell Caster': [{ id: 'spell-caster', rom: 'spell-caster.bin' }],
  NUMERON: [{ id: 'numeron', set: 'fortune', rom: 'numeron.bin', art: 'numeron-2600/site/print/label-front-small.jpg' }],
  ASTRON: [{ id: 'astron', set: 'fortune', rom: 'astron.bin', art: 'astron-2600/site/print/label-front-small.jpg' }],
  ARCANON: [{ id: 'arcanon', set: 'fortune', rom: 'arcanon.bin', art: 'arcanon-2600/site/assets/fool.jpg' }],
  HEXON: [{ id: 'hexon', set: 'fortune', rom: 'hexon.bin', art: 'hexon-2600/site/print/label-front-small.jpg' }],
  ESPERON: [{ id: 'esperon', set: 'fortune', rom: 'esperon.bin', art: 'esperon-2600/site/print/label-front-small.jpg' }],
  SABLON: [{ id: 'sablon', set: 'fortune', rom: 'sablon.bin', art: 'sablon-2600/site/print/label-front-small.jpg' }],
  BIORON: [{ id: 'bioron', set: 'fortune', rom: 'bioron.bin', art: 'bioron-2600/site/print/label-front-small.jpg' }],
  RUNON: [{ id: 'runon', set: 'fortune', rom: 'runon.bin', art: 'runon-2600/site/print/label-front-small.jpg' }],
  Arcade: [keep('arcade', 'arcade')], Junction: [keep('junction', 'line')], Paddock: [keep('paddock', 'park')], Roadside: [keep('roadside', 'road')], Island: [keep('island', 'island')], Airfield: [keep('airfield', 'field')],
  'Lot & Block': [{ id: 'lot-and-block', rom: 'lot-and-block.bin', art: 'lot-and-block/site/print/label-front-small.jpg' }],
  'Stake & Claim': [{ id: 'stake-and-claim', rom: 'stake-and-claim.bin', art: 'stake-and-claim/art/hero-7.png' }],
  Mawkin: [{ id: 'mawkin', rom: 'mawkin.bin', art: 'mawkin/site/print/label-front-small.jpg' }],
  'Long Haul': [{ id: 'long-haul', rom: 'long-haul.bin', line: 'Cross a large universe at the speed of ships: plot a course, trade, and watch the news age as it travels. Every voyage ends with a report for your phone.' }],
  'Twenty-Seven Fields': [{ id: 'twenty-seven-fields', rom: 'twenty-seven-fields.bin', line: 'A country to cross by tank, where the war starts again at every bell. A test, with nine places and one errand.' }],
  'Mind the Walls': [{ id: 'mind-the-walls', rom: 'nine-rooms.bin', line: 'A building where every room you leave is rebuilt behind you. A test, with nine rooms and no story yet.' }],
  'Points & Crossings': [{ id: 'points-and-crossings', rom: 'points-and-crossings.bin', line: 'Three railway tracks bend into the screen, and you cannot stop running. Coins on one, a train on another: which one? An early build.', art: 'points-and-crossings/site/assets/hero.jpg' }],
  'Pick & Mix': [{ id: 'pick-and-mix', rom: 'pick-and-mix.a26', line: 'A party game: twelve small games, with a podium after each, or a board to play them on. One to four players: the second uses B, and a friend can share a stick. A QR code at the end opens the winner\'s certificate on your phone. An early build.', art: 'pick-and-mix/site/print/label-front-small.jpg' }],
  'Cut & Fill': [{ id: 'cut-and-fill', rom: 'tide-test.bin', line: 'Goats, cubes and a rising sea. Dig at low tide, hold at high tide, and keep the water off the grass. Unfinished: this is the tide test.' }],
  Collateral: [{ id: 'collateral', rom: 'downloads/collateral.bin', line: 'You owe the bank for the ship. Trade between the ports, and pay off the loan. Unfinished, with no story yet.' }],
  'County Seat': [{ id: 'county-seat', rom: 'county-seat.bin', art: 'county-seat/site/print/label-front-small.jpg' }],
};
// Games with a cartridge of their own that are not on RetroVerse 2600's page yet. `shot` is a screenshot in the game's project.
// `warn` is said while the cartridge is in the hand, before it can be plugged in. `how` takes the place of "Arrow keys move, Space fires", and `go` of "The game's page". `smooth` blends the pictures on the television (src/main.js).
const EXTRA = [{ id: 'cart-of-memories', name: 'Cart of Memories', line: 'A photo album with a song: fifteen pictures of a made-up family, in time with the music. Made with Picture Cart.', smooth: true, warn: 'If flashing affects you, leave this on the shelf. It flickers on a real console, and this television smooths most of that away.', how: 'Left and right turn the pages, and Space holds one.', go: 'Make one like it', page: 'https://picture-cart.retroverse.studio/#album', rom: 'https://picture-cart.retroverse.studio/album/cart-of-memories.bin', genre: ['music'], players: '1', tags: 'photo album photos photographs pictures slideshow family memories song music Third Voice Picture Cart 512K 3E one player 1 player', art: 'picture-cart/art/album/beach.jpg', shot: 'picture-cart/art/album/beach.jpg' }];
// Two Voices is a set of cartridges with one page, not a game on RetroVerse 2600's page. `set` puts them in one drawer. The songs come from the project's README, so that a search finds them.
const T = 'https://two-voices.retroverse.studio/', VOLUMES = [['christmas', 'Christmas'], ['sea-shanties', 'Sea Shanties'], ['birthday-party', 'Party Songs', 'party-songs'], ['nursery-rhymes', 'Nursery Rhymes', 'nursery'], ['marching', 'Marching'], ['music-hall', 'Music Hall'], ['around-the-world', 'Around the World'], ['campfire', 'Campfire'], ['hymns', 'Hymns'], ['originals', 'Originals'], ['lullabies', 'Lullabies'], ['bush-songs', 'Bush Songs'], ['classics', 'Classics']];
const SONGS = [...fs.readFileSync(at('two-voices/README.md'), 'utf8').matchAll(/^\| \*\*(.+?)\*\*(?: \((.+?)\))? \| (.+?) \| 32K \|$/gm)].map((m) => ({ names: [m[1], m[2]], songs: m[3] }));
// Boxes and labels have the title above the painting. This keeps the painting: how wide, and how far down it starts, as parts of the picture's width.
const cut = (wide, down) => (w) => [`-crop`, `${Math.round(w * wide)}x${Math.round(w * wide * 0.75)}+${Math.round((w * (1 - wide)) / 2)}+${Math.round(w * down)}`, '+repage'], width = (f) => +execFileSync('magick', ['identify', '-format', '%w', f]);
const crop = (p) => (/^two-voices/.test(p) ? cut(1, 0.2) : /box-front/.test(p) ? cut(0.76, 0.52) : /label-front|many-worlds/.test(p) ? cut(0.76, 0.42) : cut(0.74, 0.25))(width(decodeURI(at(p).pathname)));
// Manuals: an address on the web, or a file in the game's project that becomes a page in site/manuals. A game with neither has its controls only.
const WEB = { 'dot-and-dash-open-world': 'handbook-2.html', 'stake-and-claim': 'how-to-play.html', 'stella-was-alone': 'https://stellasevolution.retroverse.studio/games/01-stella-was-alone/manual/manual.html', 'stella-was-together': 'https://stellasevolution.retroverse.studio/games/02-stella-was-together/manual/manual.html' }, NONE = new Set(['rail-ghost', 'cloudbase', 'agar', 'cut-and-fill', 'collateral', 'mind-the-walls']);
const FILES = { 'phosphor-deep': 'phosphor-deep/MANUAL.md', 'still-life': 'still-life/MANUAL.md', b3s23: 'b3s23/games/04-b3s23-hires/MANUAL.md', 'hands-on-ai-lab': 'hands-on-ai-lab/MANUAL.md', 'hands-on-security-lab': 'hands-on-security-lab/MANUAL.md', 'hands-on-algorithms-lab': 'hands-on-algorithms-lab/MANUAL.md', 'hands-on-ca-lab': 'hands-on-ca-lab/MANUAL.md', 'please-go-on': 'please-go-on/docs/manual.md', 'spell-caster': 'hey-stella/rom/spell-caster/README.md' };
function manual(c, page) {
  if (NONE.has(c.id)) return undefined; if (!FILES[c.id]) return new URL(WEB[c.id] ?? 'manual.html', page.replace(/[?#].*$/, '')).href;
  const [repo, ...rest] = FILES[c.id].split('/'), base = `https://raw.githubusercontent.com/retroverse-studios/${repo}/main/${rest.join('/')}`, web = `https://github.com/retroverse-studios/${repo}/blob/main/${rest.join('/')}`;
  const body = execFileSync('pandoc', ['-f', 'gfm', '-t', 'html', decodeURI(at(FILES[c.id]).pathname)], { encoding: 'utf8' }).replace(/(<img[^>]*src=")([^"]+)"/g, (_, a, u) => `${a}${new URL(u, base)}"`).replace(/(<a[^>]*href=")(?!#)([^"]+)"/g, (_, a, u) => `${a}${new URL(u, web)}" target="_blank" rel="noopener"`);
  fs.mkdirSync(new URL('../site/manuals/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL(`../site/manuals/${c.id}.html`, import.meta.url), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${c.id}: the manual</title><link rel="stylesheet" href="manual.css"><main>${body}</main></html>\n`); return `manuals/${c.id}.html`;
}
// Controls: the table on the game's own page, or these, from its manual.
const LAB = [['← → ↑ ↓', 'Walk the map, choose a room, or turn the room\'s knobs'], ['Space', 'Open a region\'s list of rooms, go in, and what the room says'], ['←', 'On a list, back to the map'], ['SELECT', 'Back to the map'], ['RESET', 'The room from the start. On the map, start again']];
const STICK = (t) => t.map(([k, v]) => [{ 'Up, down': '↑ ↓', 'Left, right': '← →', Up: '↑', Down: '↓', Fire: 'Space', 'Hold fire': 'Hold Space' }[k] ?? k, v]);
const KEYS = {
  'last-spur': (t) => t.map(([k, v]) => (/^RESET/.test(k) ? ['RESET', 'Return to the title'] : [k, v])),
  'wake-diver': (t) => t.filter(([k]) => k !== 'M').map(([k, v]) => [{ L: 'Colour switch', C: 'Left switch', P: 'Right switch' }[k] ?? k, v.replace(/: the (Colour\/B&W|left difficulty|right difficulty) switch/, '')]),
  'two-voices': [['← →', 'Choose SING, PLAY or LISTEN. On a start screen, change the line'], ['↑ ↓', 'Choose a line'], ['Space', 'Go on, or start the song. In PLAY, catch the note'], ['Hold Space', 'Two seconds: go back'], ['SELECT', 'The next song'], ['RESET', 'Back to the title']],
  'long-haul': (t) => t.filter(([k]) => k !== 'M'), collateral: (t) => t.filter(([k]) => k !== 'P').map(([k, v]) => [k, v.replace(/^SELECT, on/, 'On').replace(/^RESET: back/, 'Back')]), mawkin: STICK,
  'cut-and-fill': [['← → ↑ ↓', 'Move the cursor'], ['Space', 'Dig, or put a cube down'], ['Space with ← →', 'Choose: PICK, EARTH, STONE, or LET SEA IN'], ['Space with ↑ ↓', 'Turn the view a quarter'], ['SELECT', 'Turn the view too'], ['On LET SEA IN', 'Press Space when you are ready. There is no clock']],
  'twenty-seven-fields': [['← →', 'Turn'], ['↑ ↓', 'Drive, or back up'], ['Space', 'Start. Fire, when the rival is there. When it is not, open or close the map'], ['Hold Space', 'As the map opens: back to the title'], ['RESET', 'Back to the title']],
  'mind-the-walls': [['← → ↑ ↓', 'Walk'], ['Stand still', 'Beside a robot, for about five seconds: the room holds still'], ['RESET', 'Start again']],
  'pick-and-mix': [['Space', 'Lolly, the left player: join in, and play'], ['B', 'Toffee, the right player: join in, and play'], ['↑', 'On the title, once you are in: a friend joins on your stick. ↓ takes them out again'], ['← →', 'On the title, change the setting that is lit: the bag, how many games, or the level'], ['↑ ↓', 'On the title, before you join: the setting before or after'], ['SELECT', 'On the title, the next bag'], ['→', 'After CHAMPION: everybody\'s medals, and again for the QR code of the certificate. ← goes back'], ['RESET', 'Back to the title']],
  'points-and-crossings': [['Space', 'Start running. On the run, jump'], ['← →', 'One track over. On the title, choose the place, or change the line'], ['↑', 'Jump'], ['↑ ↓', 'On the title, go through the menu: the place, day or night, sound, contrast'], ['SELECT', 'Back to the title'], ['RESET', 'Start again'], ['Colour switch', 'More contrast']],
  'cart-of-memories': [['← →', 'The page before, or after. The pictures are then out of step with the song'], ['Space', 'Hold this page. Again lets it go'], ['RESET', 'The first page']],
  numeron: STICK, astron: STICK, arcanon: STICK,
  hexon: [['Hold Space', 'Shake the coins. Let go to throw them'], ['Space', 'Turn the page'], ['← →', 'On the title and while you read, choose the words'], ['↑', 'At the end, send the reading to your phone'], ['↓', 'On the title, how it works. Again: a code that opens the manual on a phone'], ['RESET', 'A new question']],
  esperon: [['Hold Space', 'Shuffle the cards, or shake the dice. Let go to deal or throw'], ['Space', 'Turn the page, or take the move'], ['← →', 'Pages back and on, choices, and which die to move by'], ['↓', 'On the title, how it works. Again: a code that opens the manual on a phone'], ['RESET', 'Back to the title']],
  sablon: [['Space', 'Poke a mark in the sand. Stop, and the row ends by itself. In the sums, stop and go on. In the reading, turn the page'], ['Hold →', 'In the sand, have the marks made for you'], ['← →', 'On the title, who pokes the sand. In the sums and the reading, back and on'], ['↓', 'On the title, how it works. Again: a code that opens the manual on a phone'], ['RESET', 'Back to the title']],
  bioron: [['Space', 'Drop the coin. With a date, go on. With the chart, read the day in the middle, a page at a time'], ['Hold Space', 'With a date, go back. With the chart, start again with another birthday'], ['↑ ↓', 'Change a date. With the chart, a day back and on'], ['← →', 'On the title, one person or two. With the chart, a month back and on, or with a friend, another wave. In the reading, back and on'], ['↑', 'On the title, the options: picture and sound'], ['↓', 'On the title, how it works. Again: a code that opens the manual on a phone'], ['SELECT', 'On the title, begin without the coin. With the chart, another birthday'], ['RESET', 'Back to the title']],
  runon: [['Space', 'Begin. Take a bag, or go on'], ['Hold Space', 'Shake the bag. Let go, and a stone comes out'], ['← →', 'Choose a bag. With all three stones out, read one of them again. At the end, choose what to do next'], ['↓', 'On the title, how it works. Again: a code that opens the manual on a phone'], ['SELECT', 'Back to the three bags'], ['RESET', 'Back to the title']],
  'phosphor-deep': [['← → ↑ ↓', 'Walk, or choose a line'], ['Space', 'Act: go in, take, or choose'], ['SELECT', 'Back to the title. The adventure is lost'], ['RESET', 'A new adventure. Everything not saved in a password is lost'], ['Left switch', 'A: monsters hit harder'], ['Right switch', 'A: you heal half as fast']],
  'many-worlds': [['← →', 'Turn through the worlds, or pick an answer'], ['Space', 'Play this world, or commit this answer'], ['SELECT', 'Leave a run']],
  'stella-was-alone': [['← →', 'Move the shape you control'], ['Space', 'Jump. On the title, start. On her thoughts, go on'], ['↓ with Space', 'Change shape, when there are two']],
  'stella-was-together': [['← →', 'Walk'], ['Space', 'Jump. On the title, start. On her thoughts, go on'], ['↓ with Space', 'Change who you are']],
  'still-life': [['← →', 'Move the piece. On the title, change the line'], ['Space', 'Turn the piece. On the title, play'], ['↑', 'Drop it'], ['↓', 'Hurry it down'], ['SELECT', 'Back to the title'], ['RESET', 'The same game again']],
  b3s23: [['← → ↑ ↓', 'Choose a line, or move the cursor'], ['Tap Space', 'Turn a cell on or off. While it runs, pause'], ['Space held as you move', 'Draw'], ['Space held still', 'Run'], ['SELECT', 'The next pattern'], ['RESET', 'Run, or pause']],
  'hands-on-ai-lab': [['← → ↑ ↓', 'Sail. On an island, choose a room'], ['Space', 'Land, go in, and run or pause a room'], ['SELECT', 'Back to the sea'], ['RESET', 'The room from the start. At sea, a new voyage']], 'hands-on-security-lab': LAB,
  'spell-caster': [['Hold Space', 'On the title, start a duel with the joystick'], ['← →', 'Choose a spell. The rune beside your wizard shows it'], ['Space', 'Cast it'], ['RESET', 'Back to the title']],
};
async function controls(c, page) {
  const own = KEYS[c.id] ?? KEYS[c.set]; if (Array.isArray(own)) return own.map(([k, v]) => [name(k), v]);
  const b = await (await fetch(page.replace(/[?#].*$/, ''))).text(), tables = [...b.matchAll(/<table class="controls[^>]*>([\s\S]*?)<\/table>/g)].map((m) => [...m[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((d) => plain(d[1]))).filter((r) => r.length === 2));
  let t = c.id === 'dot-and-dash-open-world' ? tables[1] : c.id === 'agar' ? tables.slice(0, 2).flat() : tables[0]; if (!t) { missing.push(c.id + ': controls'); return []; } if (own) t = own(t); return t.filter(([, v]) => v !== 'Full screen').map(([k, v]) => [name(k), v]);
}
const plain = (s) => text(s.replace(/&larr;/g, '←').replace(/&rarr;/g, '→').replace(/&uarr;/g, '↑').replace(/&darr;/g, '↓').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&deg;/g, '°').replace(/&nbsp;/g, ' ')), name = (k) => k.replace(/^(SELECT|Shift\+Space)$/, 'F1, Select').replace(/^(RESET|Shift\+Enter)$/, 'F2, Reset').replace(/^Arrows$/, '← → ↑ ↓');
// These are type 3E, as their own pages say. The emulator works out the others for itself.
const BIG = new Set(['last-spur', 'wake-diver', 'phosphor-deep', 'please-go-on', 'many-worlds', 'still-life', 'agar', 'hands-on-ai-lab', 'hands-on-security-lab', 'hands-on-algorithms-lab', 'hands-on-ca-lab', 'numeron', 'astron', 'arcanon', 'hexon', 'esperon', 'sablon', 'bioron', 'runon', 'lot-and-block', 'stake-and-claim', 'county-seat', 'mawkin', 'long-haul', 'cut-and-fill', 'collateral', 'cart-of-memories', 'keepers-arcade', 'keepers-junction', 'keepers-paddock', 'keepers-roadside', 'keepers-island', 'keepers-airfield']), carts = [], missing = [], art = fs.mkdtempSync(os.tmpdir() + '/labels-') + '/';
const picture = (c, from) => execFileSync('magick', [decodeURI(from.pathname), ...(/hero|fool|album/.test(c.art) ? [] : c.art ? crop(c.art) : ['-filter', 'point']), '-resize', c.art ? '360x270^' : '360x270!', '-gravity', 'center', '-extent', '360x270', '-strip', art + c.id + '.png']);
for (const [, head, body] of page.matchAll(/<a class="game(?: soon)?"([^>]*)>([\s\S]*?)<\/a>/g)) {
  const a = (n) => text(head.match(new RegExp(`\\b${n}="([^"]*)"`))?.[1]), pic = body.match(/<img[^>]*src="([^"]+)"/)?.[1], name = text(body.match(/class="game-name">([\s\S]*?)<\/span>/)?.[1]), url = a('href');
  if (!name || !pic || !(['now', 'early'].includes(a('data-status')) || CARTS[name]) || /patcher|title-cart/.test(url)) continue;
  if (!CARTS[name]) { missing.push(name); continue; }
  const line = text(body.match(/class="game-line">([\s\S]*?)<\/span>\s*$/)?.[1] ?? body.match(/class="game-line">([\s\S]*?)<\/span>/)?.[1]), short = line.match(/^.*?[.!?](?= [A-Z]|$)(?: .*?[.!?](?= [A-Z]|$))?/)?.[0] ?? line;
  for (const c of CARTS[name]) {
    const from = c.art ? at(c.art) : at('2600/' + pic); if (!fs.existsSync(from)) missing.push(name + ': ' + from.pathname);
    picture(c, from);
    carts.push({ id: c.id, name: c.name ?? (c.set === 'keepers' ? 'Keepers: ' + name : name), short: c.set === 'keepers' ? name : undefined, set: c.set, line: c.line ?? short, page: c.page ?? url, manual: manual(c, c.page ?? url), rom: new URL(c.rom, url).href, type: BIG.has(c.id) ? 'bankswitch_3E' : undefined, genre: a('data-genre').split(' '), players: c.players ?? a('data-players'), tags: a('data-tags') + ' ' + (c.name ? name : '') });
  }
}
for (const { shot, ...c } of EXTRA) { if (!fs.existsSync(at(shot))) missing.push(c.name + ': ' + shot); picture(c, at(shot)); carts.push({ ...c, art: undefined, type: BIG.has(c.id) ? 'bankswitch_3E' : undefined }); }
for (const [id, name, tab = id] of VOLUMES) {
  const v = SONGS.find((x) => x.names.includes(name)), c = { id: 'two-voices-' + id, name: 'Two Voices: ' + name, short: name, set: 'two-voices', art: `two-voices/art/${id}.png` }; if (!v) { missing.push(c.name + ': songs'); continue; } if (!fs.existsSync(at(c.art))) missing.push(c.name + ': ' + c.art); picture(c, at(c.art));
  const songs = v.songs.replace(/^(New songs written for Two Voices|To play along with, no words): /, ''), few = songs.split(/[,;] (?:to play along with, no words: )?/).slice(0, 3).join(', '); carts.push({ id: c.id, name: c.name, short: c.short, set: c.set, line: `Sing along, play along or listen: ${few} and more.`, page: T + '#' + tab, manual: T + 'manual.html', rom: `${T}two-voices-${id}.bin`, genre: ['music'], players: '1', tags: `Two Voices song songs singalong sing karaoke music tune words lyrics 32K one player 1 player ${v.names.filter(Boolean).join(' ')} ${songs}` });
}
for (const name of SONGS.map((x) => x.names)) if (!VOLUMES.some((v) => name.includes(v[1]))) missing.push('Two Voices: ' + name[0]);
await Promise.all(carts.map(async (c) => { c.keys = await controls(c, c.page); }));
fs.writeFileSync(new URL('../site/games.json', import.meta.url), JSON.stringify(carts, null, 1) + '\n'); execFileSync('magick', ['montage', ...carts.map((c) => art + c.id + '.png'), '-geometry', '360x270+0+0', '-tile', '6x', '-quality', '82', decodeURI(new URL('../site/labels.jpg', import.meta.url).pathname)]); fs.rmSync(art, { recursive: true }); console.log(carts.length + ' cartridges'); if (missing.length) { console.log('Not in the list in this file: ' + missing.join(', ')); process.exitCode = 1; }
