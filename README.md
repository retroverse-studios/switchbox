# Switchbox

A living room from about 1977, in the browser. The radio, the television and the games console all work, and a switch box chooses between them.

- **Radio:** [Switchbox Radio](https://switchbox-radio.retroverse.studio/), live. The radio's screen shows the song and its sound wave. You can read the story and the words of a song, and go from it to its game.
- **TV:** Switchbox TV, showing [The All-Day Picture House](https://picture-house.retroverse.studio/), with a channel dial, a TV guide, the story behind each film, and a link to the original. Channel 9 shows the original film. Channels 4 to 7 show the same film as four kinds of Atari 2600 screen: two-tone and four-tone, which an ordinary cartridge can show, and fine cells with two tones or four (inspired by [MovieCart](https://github.com/lodefmode/moviecart), by Lodef Mode, and needing special hardware like it). Channel 8 is a [test card](testcard/testcard.asm), a real cartridge that draws with every part of the console's picture chip. Channel 10 is Coming Attractions: the trailers for our games and tools, made with [Trailerwright](https://trailerwright.retroverse.studio/), one after another in a new order every time round. **Play** goes from a trailer to its cartridge. Channel 2/3 is the console.
- **Games:** shelves of cartridges to search, or to have one picked for you. A drawer holds a set. There are five: the thirteen [Two Voices](https://two-voices.retroverse.studio/) singalong cartridges, the Deep Six, the Hands-on Labs, Keepers, and The Fortune Machines, which are NUMERON, ASTRON, ARCANON, HEXON, ESPERON, SABLON, BIORON, RUNON and BESTION. Take one, plug it in, and play it on the television. One cartridge is a photo album with a song, *Cart of Memories*, made with [Picture Cart](https://picture-cart.retroverse.studio/). It flickers on a real console, so the television blends its pictures. The switches on the console work. The joystick on the table works too. The game's manual lies beside it, and **Controls** shows the keys, lit up as you press them. To play a ROM file of your own, take the blank cartridge, first on each shelf, or drop files on the page. It is named from its file, and you can rename it.
- **Your shelves:** **Tidy** adds shelves and drawers, moves, sorts, renames and hides cartridges, and deletes ROMs of yours. It is all kept in your browser, on your device, and goes if you clear the browser's data. **Save shelves** puts it in one file, your ROMs included, and **Load shelves** brings it back, there or on another device. **Start again** puts the shelves back as they came, and keeps your ROMs.
- **The radio, full screen:** seven patterns that move with the music and melt into each other. The arrow keys or a click bring another.
- **The picture:** full screen, black and white, a rolling bar, a noisy signal, and NTSC, PAL or SECAM for the games.
- **Something to read:** *The Daily Switch*, a newspaper of made-up news, weather, sport and ads from the towns in the games, and *Fire Button*, a magazine about the tools for making your own Atari 2600 things. The words of both are in `site/papers.json`.

Everything in the room can also be used from the buttons below it, with a mouse, a keyboard or a finger. **Hide the bar**, or the H key, folds those buttons away and leaves only the room.

The radio can play on in the background while you play a game or watch a film. Tick **Radio in the background**, or press R. The radio and the television have a volume each, so either can be turned right down. When a song is about a game on the shelf, **Play** goes to its cartridge.

## Run it

    npm start        # http://localhost:8620

`site/` is the whole site: static files, with no server of its own. It reads what the station, the picture house and the game sites publish.

## Change it

    npm install
    npm run games    # reads the games from ../2600/games.html, and makes games.json, labels.jpg and manuals/ in site/
    npm run testcard # assembles testcard/ with dasm, checks its picture, and puts both in site/
    npm test         # checks the shelves (nothing lost, nothing twice, nothing overfull) and channel 10's order
    npm run build    # puts src/ into site/app.js and site/emulator-worker.js

A new game on RetroVerse 2600's page also needs a line in `tools/games.mjs`, to say where its ROM is, and one for its manual or controls if its own page has neither. It then finds its own place, on the shelves people have already changed too. Two Voices is read from its README, and a new volume needs a line in the same tool. The film stories come from the picture house, at `/stories.json`. The trailers' list comes from Trailerwright: `make tv` there, and a push, adds a new trailer to channel 10 with no change here. A game that is not on that page goes in `EXTRA` in the tool, and one that is still on the way there stays out until it has a line. The tool needs ImageMagick and pandoc. `npm run games` names any that are missing.

| File | What it is |
| --- | --- |
| `testcard/`, `tools/testcard.mjs` | The test card's cartridge. It needs `vcs.h`, from the folder named in `DASM_INCLUDE` |
| `src/lights.js` | The radio's patterns |
| `src/room.js`, `src/paint.js` | The room, the camera and what you can click |
| `src/tv.js`, `src/reel.js`, `src/palette.js` | The television. The last two are copies from the picture house |
| `src/trailers.js` | Channel 10: the list of trailers, their order, and the card before each |
| `src/radio.js` | The stream, what is playing, and the radio's screen |
| `src/play.js`, `src/emulator-worker.js` | The console |
| `src/shelves.js`, `test/` | What is on which shelf and in which drawer, and the file you can save |
| `src/keep.js` | Your shelves and ROMs, in the browser's IndexedDB |
| `src/main.js` | The switch, the buttons, the shelf and the guides |

## Who made this, and how

I am Michael Borck. This was made with the help of generative AI models, under my direction. [AI-USE.md](AI-USE.md) has the details, and [JOURNAL.md](JOURNAL.md) tells how it was made.

The console is emulated by [6502.ts](https://github.com/6502ts/6502.ts), by Christian Speckner and contributors, and the room is drawn with [three.js](https://threejs.org/). Both are MIT licensed. The code here is under the MIT licence too. Not made or approved by Atari.
