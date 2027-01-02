# How AI was used

Switchbox was made with the help of generative AI models, under my direction. I am Michael Borck. I have followed the Atari 2600 scene for years and I am not an expert on the machine. The people who built the scene are.

## What generative AI models did

- Wrote the code for the page and its tools.
- Designed the room, and wrote the code that draws it.
- Wrote the text on the page and in this repo.
- Wrote the newspaper and the magazine. The people, towns and prices in the newspaper come from the games' manuals and from Switchbox Radio's scripts. Some of its quotes and small events were made up by the model.
- Wrote the list of keys for the games whose own pages have none, from their manuals.
- Designed the test card, and wrote its cartridge.
- Designed the radio's full-screen patterns, and wrote the code that draws them.
- Wrote the journal, from our conversations.
- Wrote the checks described below.
- Made the trailer, with [Trailerwright](https://github.com/retroverse-studios/trailerwright): the words, the shot list, the music and the narration. The song in it is Pole Ten, by our Third Voice, also made with generative AI models.

The paintings on some of the cartridge labels are from the games' own boxes. Each game's repo says how its art was made.

## What I did

- Had the idea: one front door that looks like a television with a radio on top, and a switch between them.
- Asked for the 1970s living room, the console with live switches, the shelf of cartridges, the use of your own ROM and the blank cartridge for it, the original film as a channel, a channel of trailers, shelves, drawers and a way to manage, save and load them, the radio's screen, the TV guide, the newspaper and the magazine, the manuals on the table, the working joystick, the channel dial, the curtains, the rolling bar, the noisy picture, the black and white picture, the three kinds of television and the full screen. Asked for a test card drawn with the background, sprites, missiles and ball, and for bright, swirling patterns on the radio's full screen.
- Tried it as it was made, and said what to change.
- Decided that the radio, the television and the games stay projects of their own.

## The song

*One at a Time*, the song on this project's page, is one to listen to. Generative AI models wrote its words, from the project's README, and made its music and singing. Michael Borck picked it by ear from three takes. [How the song was made](https://third-voice.retroverse.studio/making-of.html) is told in the Third Voice project, which keeps our songs.

## What AI did not make

- [6502.ts](https://github.com/6502ts/6502.ts), the emulator in the console, by Christian Speckner and contributors.
- [three.js](https://threejs.org/), which draws the room, by its authors.
- [MovieCart](https://github.com/lodefmode/moviecart), by Lodef Mode, which inspired the two Fine cells channels. None of its code is used.
- The films, which are by the people named in the TV guide.
- The Atari 2600, and what its scene has worked out and shared about it.

## How the work is checked

I check the work by using it. I do not review the code line by line; the automated checks below do that job.

A program opened the page in a browser, at the size of a desktop and of a phone. It turned the switch and the channel dial, pushed the joystick, used the guide, the manuals and the shelf, started every cartridge, tried full screen and the three kinds of television, and looked for errors.

The same program loaded two hundred ROMs of its own, moved, renamed, hid and deleted cartridges, saved the shelves and loaded them in another browser, and tried a browser that refuses to keep anything. Other tests check that no change to the shelves loses a cartridge, and that channel 10 plays every trailer once in each round and never the same one twice running.

The test card is run in an emulator each time it is built. A program counts its lines and checks its bars, its greys and its circle against the plan.

The radio's patterns were run with the station playing, and measured for speed and for flashing.

Mistakes may remain. If you find one, please [open an issue](https://github.com/retroverse-studios/switchbox/issues) or send a pull request.

## Project history

[JOURNAL.md](JOURNAL.md) says what was asked, what came back and what changed. The first commit holds the first day's work. Commits made with a generative AI model carry a `Co-Authored-By` line.

More of my work with AI is at [RetroVerse 2600](https://2600.retroverse.studio/) and [RetroVerse Worlds](https://worlds.retroverse.studio/), and in the book [Design the Game, Direct the AI](https://michael-borck.github.io/design-the-game-direct-ai/).
