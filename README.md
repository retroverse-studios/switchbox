# Switchbox

A living room from about 1977, in the browser. The radio, the television and the games console all work, one at a time, and a switch box chooses between them.

- **Radio:** [Switchbox Radio](https://switchbox-radio.retroverse.studio/), live. The radio's screen shows the song and its sound wave. You can read the story and the words of a song, and go from it to its game.
- **TV:** Switchbox TV, showing [The All-Day Picture House](https://picture-house.retroverse.studio/), with a channel dial, a TV guide, the story behind each film, and a link to the original. Channel 10 shows the original film. Channels 4 to 8 show the same film as five kinds of Atari 2600 screen: two-tone, blocks, edges, colour cells, and fine cells (inspired by [MovieCart](https://github.com/lodefmode/moviecart), by Lodef Mode, and needing special hardware like it). Channel 9 is a [test card](testcard/testcard.asm), a real cartridge that draws with every part of the console's picture chip. Channel 2/3 is the console.
- **Games:** a shelf of cartridges to search, or to have one picked for you. Take one, plug it in, and play it on the television. The switches on the console work. The joystick on the table works too. The game's manual lies beside it, and **Controls** shows the keys, lit up as you press them. To play a ROM file of your own, take the blank cartridge, first on the shelf, or drop the file on the page. It stays in your browser.
- **The radio, full screen:** seven patterns that move with the music and melt into each other. The arrow keys or a click bring another.
- **The picture:** full screen, a rolling bar, a noisy signal, and NTSC, PAL or SECAM for the games.
- **Something to read:** *The Daily Switch*, a newspaper of made-up news, weather, sport and ads from the towns in the games, and *Fire Button*, a magazine about the tools for making your own Atari 2600 things. The words of both are in `site/papers.json`.

Everything in the room can also be used from the buttons below it, with a mouse, a keyboard or a finger.

## Run it

    npm start        # http://localhost:8620

`site/` is the whole site: static files, with no server of its own. It reads what the station, the picture house and the game sites publish.

## Change it

    npm install
    npm run games    # reads the games from ../2600/index.html, and makes games.json, labels.jpg and manuals/ in site/
    npm run testcard # assembles testcard/ with dasm, checks its picture, and puts both in site/
    npm run build    # puts src/ into site/app.js and site/emulator-worker.js

A new game on RetroVerse 2600's page also needs a line in `tools/games.mjs`, to say where its ROM is, and one for its manual or controls if its own page has neither. The film stories come from the picture house, at `/stories.json`. The tool needs ImageMagick and pandoc. `npm run games` names any that are missing.

| File | What it is |
| --- | --- |
| `testcard/`, `tools/testcard.mjs` | The test card's cartridge. It needs `vcs.h`, from the folder named in `DASM_INCLUDE` |
| `src/lights.js` | The radio's patterns |
| `src/room.js`, `src/paint.js` | The room, the camera and what you can click |
| `src/tv.js`, `src/reel.js`, `src/palette.js` | The television. The last two are copies from the picture house |
| `src/radio.js` | The stream, what is playing, and the radio's screen |
| `src/play.js`, `src/emulator-worker.js` | The console |
| `src/main.js` | The switch, the buttons, the shelf and the guides |

## Who made this, and how

I am Michael Borck. This was made with the help of generative AI models, under my direction. [AI-USE.md](AI-USE.md) has the details, and [JOURNAL.md](JOURNAL.md) tells how it was made.

The console is emulated by [6502.ts](https://github.com/6502ts/6502.ts), by Christian Speckner and contributors, and the room is drawn with [three.js](https://threejs.org/). Both are MIT licensed. The code here is under the MIT licence too. Not made or approved by Atari.
