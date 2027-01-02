# Journal

What was asked, what came back, what was turned down and why, in the order it happened. Newest at the bottom. "The model" is the generative AI model in the session. Times are in Perth.

The idea came up while working on [The All-Day Picture House](https://github.com/retroverse-studios/picture-house), and its journal has the start of the conversation.

## 2026-12-23, early morning: one front door

**Asked.** Michael had a radio station, a picture house and a shelf of games, each with a site of its own. He wondered about renaming them to match, and then about one site called Switchbox that looks like a switch box and changes between the three, with a short quiz that picks a game for your mood. Was there some way to tie them all together?

**Decided.** The three stay projects of their own, and Switchbox is a fourth: the front door. Michael described it as a picture of a television with the games or the picture house in it and a radio on top, where turning on the radio turns the television off.

**Came back.** A flat page: a drawn television, a radio, a switch with three positions, and three questions that led to one game. The picture house and the station already published what it needed, so nothing about them had to change.

## 2026-12-23, morning: a living room

**Asked.** To make it a 1970s living room, with the console in front of the television and its switches working, a case of cartridges to look through, and a way to use a ROM of your own that turns into a cartridge with its name on. The radio should have a screen with the sound wave and the song. The television should have a guide. Michael liked the three questions, but not every time. He liked 3D too, and saw the trouble with it: walk round the room and you can no longer see the screen.

**Came back.** A 3D room where you stay on the couch. The view glides between a few fixed places, so the screen is square on whenever you watch it. The real emulator plays on the television's glass, and the picture lights the room. The quiz became moods to choose from on the shelf, and a button that rummages and picks a cartridge for you.

**Found on the way.** Every game's site already lets other pages read its ROM, so the room holds no copies. The Deep Six became six cartridges and Stella's Evolution two, which makes 33 on the shelf. The radio can say which show comes next but not which song, because the station picks songs as it goes.

**The model's mistakes.** The first wallpaper was louder than the television. The first description of some Deep Six games was a guess, and was replaced with the words from their own pages. Several large cartridges were first run as the wrong type, until each game's page was read for the right one. The label pictures were 33 separate files, which was too many at once for the small server used in testing, so they are one file now.

## Something to read

**Asked.** Playing, watching and listening happen in the room, and leaving it should take a second step. Michael confirmed that, and asked whether a newspaper was worth having: news, weather and sport from the towns in the games, as though they were real, so that no real person or place is used. And perhaps a magazine about the tools for making your own Atari things, and the book.

**Came back.** *The Daily Switch* and *Fire Button*, leaning beside the television. The newspaper's people, towns and prices come from the games' manuals and from Switchbox Radio's scripts. Some of its quotes and small events were made up for it by the model. Both names are the model's suggestions. Links that leave the page have an arrow.

## Polish

**Asked.** Michael tried it and liked the lamp, the volume knob, the dial and the switch box on the table. He asked for curtains that close, a manual on the table when a cartridge goes in, the story behind the film or the song, a joystick you can push, hold and let go of so that it wobbles, and a way to see the keys while playing.

**Came back.** All of those. The manuals are the games' own pages, opened beside the television, so that the game can still be seen. Nine that exist only as text files in their repos are made into pages here. Rail Ghost, Cloudbase and Agar have no manual, so their booklet has the controls. The film stories come from the picture house's guide, and the songs' notes and words from [Third Voice](https://third-voice.retroverse.studio/). The keys light up as you press them.

**Changed.** Clicking the television during a game used to sit you back on the couch. People click there to start playing, so now it does nothing.

## Channels

**Asked.** For a way to choose among the picture house's five screens. Michael suggested the channel dial, with channel 2/3 for games, numbers round it so that it is plain what it does, and a TV guide that is a channel guide too. Was there a guide on the table?

**Came back.** There was not, and now there is. Channels 4 to 8 are two-tone, blocks, edges, colour cells and MovieCart: the same film at the same moment, so you can turn the dial and compare. The dial, a row of buttons and the number keys all do it.

**The model's mistake.** The new row of buttons pushed the film's title off the page on a phone. A picture of the page at that size showed it.

**Into git.** Until here the project was a folder of files. Michael asked for it to be put under git, with this journal, written from the conversation. The first commit holds everything above.

## The picture

**Asked.** For a rolling bar, the kind you see when a camera films a television, and a noisy picture, both as options. For NTSC, PAL and SECAM for the games. And whether a full screen would work.

**Came back.** All four. Full screen brings the television's glass up to fill the height of the window, so it keeps its curve and its lines. A Picture panel holds the rest, and the page remembers the choices. Both effects start switched off.

**The model's mistakes.** On PAL and SECAM the top of the title was cut off, because the emulator waits longer for the picture to start than our NTSC games do. They now start sooner. The noise was so strong that it hid the film, and was cut by about half.

**Online.** The repo went public the same day, and the site is at switchbox.retroverse.studio.

## Channel 9

**Asked.** For a test pattern on a channel of its own: a real one converted, or one made from background, sprites, missiles and ball.

**Came back.** One made for the console, as a 4K cartridge. The famous cards belong to the broadcasters who drew them, and converting one would lose its fine lines. Every kind of object has a job: the background is the colour bars and greys, the playfield the grid, the missiles the circle, the ball the centre line, and the players the name and the stripes. The channel shows a picture taken from the running cartridge, so a game that is paused on channel 2/3 stays as it was. The cartridge can be downloaded.

**The model's mistakes.** Some lines were counted a cycle too long, which doubled the height of the bars. The lower half of the circle began two lines early. A check that compares the picture with the plan, dot by dot, found the second.

## Something to look at while you listen

**Asked.** For a full screen for the radio, as the television and the games have: swirls, pulsing bright colours, pastels, waves, shapes like the Mandelbrot set, and a smooth sound wave moving across. Michael offered to look at mock-ups first, and was not sure how to explain it.

**Came back.** The patterns that music players of the late 1990s drew, made new. There are seven: a swirl, silk, a Julia set, a mandala, ribbons, a dive into the Mandelbrot set, and a lava lamp, for the room it is in. The station's own sound moves them. Each stays for half a minute and melts into another. The colours drift between bright and pastel.

**Decided.** The beat moves shapes and shifts colours. It never flashes the whole screen, because that can bring on a seizure in some people. A computer set to show less motion gets slower patterns.

**Next.** Try it in Safari and on a real phone. Later, perhaps, a week's guide with set times, and the radio's made-up advertisements and news on the television.

## 2026-12-23, evening: a blank cartridge, and the original film

**Asked.** Michael wanted a plain "load your own" cartridge on the shelf, so that people find it without looking below. He also asked for the original film as another channel.

**Came back.** The first cartridge on the shelf is blank, with a handwritten sticker, and opens the file chooser. Channel 10 plays the film itself, as ordinary video from the picture house, at the same moment as the 2600 channels. Where there is no video, as with the coming attractions, it shows the MovieCart screen.

**The guide on the table.** It now opens on what is on, with the channels below, and fills in even when the television has not been on. The film stories come from the picture house, so they are kept in one place.

## 2026-12-23, the trailer

Made with Trailerwright by recording the room. It shows songs only on the radio, because the hosts are not ready. The trailer is a link in the help panel, to the page of trailers on the 2600 site.

## 2026-12-23, channel 8

Channel 8 is now called Fine cells. The look is our own program, inspired by MovieCart, and none of MovieCart's code is in it, so Michael asked for a different name. The picture house's page now has the same channel numbers as the dial here.

## 2026-12-24: more than one shelf

**Asked.** Several cartridges had been made since the shelf was filled, and Michael asked whether it needed an update. ASTRON and the thirteen Two Voices cartridges were missing. Thirteen that are so alike would crowd the shelf, so he suggested a drawer: click it, see all thirteen, and pick again. He also asked what happens to a ROM of your own, what it is called, and how someone with a lot of them would manage: more shelves, drawers, removing and hiding, a way back to the shelf as it came, a warning about browser storage, and a file to save and load.

**Came back.** All of those. A drawer opens as a tray in front of the shelf. Your own ROMs used to be forgotten when you closed the page, and now they are kept, on a shelf called Your cartridges, named from their files. A search looks on every shelf and in every drawer, and it finds a song by its title. The Tidy panel does the rest.

**Changed.** Michael's idea was for the saved file to hold the path to each ROM. A web page may not know or reopen a path on your computer, so the file holds the ROMs themselves. They are small.

**Decided by the model.** Loading a file never deletes a ROM you have. Starting again keeps your ROMs too. A game added to the site later finds its own place on shelves you have already changed.

**The model's mistakes.** The code that keeps the ROMs had the same name as an older function, and the shelf stayed empty until a test showed it. In a browser that refuses to store anything, the page raised an error as well as its message.

**Changed.** The Newspaper, Magazine and About buttons sat over the name of the shelf. Michael asked for them to go in the bar, under the volume. On a phone they stay at the top, where they cover nothing.

**Asked.** After comparing the looks in Film to Atari, Michael chose the four he thinks best for the picture house, and wanted the same here: two that an ordinary cartridge can show, and two that need a MovieCart's kind of hardware. He also asked for a black and white picture.

**Came back.** Channels 4 to 7 are Two-tone, Four-tone, Fine cells, and Fine cells with four tones. Blocks, Edges and Colour cells are gone, so the test card is now channel 8 and the original film channel 9. The Picture button has Black and white, for the films and the games, and the light the television throws into the room turns grey with it. If the picture house has not been updated yet, the four-tone channels show the plainer screen they grew from.

**Asked.** The first shelf was full, with more cartridges to come. Michael suggested a drawer each for the Deep Six and the Hands-on Labs, so that all our cartridges stay on one shelf, and asked what else was missing.

**Came back.** Those two drawers, and one for Keepers. Mawkin, Collateral, Cut & Fill and Long Haul are on the shelf, and the last three say they are unfinished. Cut & Fill is its tide test, the newer of its two. Pick & Mix waits until its site has a cartridge. Shelves that people have already changed stay as they are, with the new cartridges added. **Start again** gives them the drawers.

**The model's mistake.** Michael saw Lullabies, Bush Songs and Classics with no picture on their labels. All the pictures are in one sheet, and his browser had kept the old one, which was a row shorter. The address of the sheet now changes with the list of cartridges.

**Pick & Mix** is on the shelf: an early build, with five of its games. The second player's button is B here. The test cartridges of Twenty-Seven Fields and Mind the Walls are there too, as Michael said they are in a good enough state.

**Asked.** The trailer could only be reached from a link in About. Michael asked for a button for it in the bar, under About, with the link kept.

**Came back.** **Watch trailer** plays it over the room. The radio, the television or the game goes quiet while it plays, and comes back when it ends or is closed.

**The room's own song.** *One at a Time* is seventies soft rock about a room where the radio, the television and the console take turns. Michael picked it from three takes. **Hear the song**, beside **Watch trailer**, plays it over the room, which goes quiet until it ends or is closed. The words, music and singing were made with generative AI models, for [Third Voice](https://third-voice.retroverse.studio/).

**Asked.** Michael wanted a way to hide the part below the room, so that the room is all there is.

**Came back.** **Hide the bar**, a tab on the bar's top edge, or the H key. The room fills the window, and everything in it still works. The tab fades when the mouse is still and comes back when it moves. Each visit starts with the bar showing.

**Asked.** Michael wanted to go from a song on the radio to the game it is about, to have the radio on while he plays, and to set the radio and the television to different volumes.

**Came back.** The way to the game was there already, as the last button in a long row, so it now comes second and stands out. **Radio in the background**, or the R key, keeps the radio on with a game or a film. Each has its own volume. The song's name in the bar opens its story, its words and its game. The radio in the room lights up and shows the song while it plays.

**Asked.** ARCANON, the tarot toy, is the third of its kind after NUMERON and ASTRON. Michael suggested a drawer for the three, and named the series **The Fortune Machines**.

**Came back.** That drawer, with ARCANON new to the shelf. Shelves that people have already changed keep NUMERON and ASTRON where they are. Pick & Mix's line now says twelve games.

**2026-12-29.** Twenty-Seven Fields has a manual, and it lies beside the cartridge. HEXON and ESPERON were on the RetroVerse 2600 page and not on the shelf here. Michael said yes to adding them, so The Fortune Machines drawer has five.

**SABLON, 2026-12-29.** It came out from under its dust sheet, and Michael said yes to a place on the shelf. The Fortune Machines drawer has six.

**Cart of Memories, 2026-12-29.** Michael asked whether Picture Cart's new things meant changes here, and said yes to putting its example album on the shelf. It is the first cartridge here that is not a game or a singalong. It shows half of each picture at a time, 30 times a second, so what to know about flashing is said while the cartridge is in your hand, before it can be plugged in. The television also blends the pictures for this one cartridge, which took the change from one frame to the next down to less than a tenth, and got rid of the stripes. *Fire Button* now mentions songs and the tutorial.

**BIORON, 2026-12-31.** The biorhythm machine is finished, with its beginner's book, and Michael asked for it in the drawer with the other fortune machines. The Fortune Machines drawer has seven. The list here is made from the RetroVerse 2600 page, where BIORON had no entry, so it went on that page too.

**RUNON, 2026-12-31.** The last of The Fortune Machines, and Michael said yes to a place for it. The drawer has all eight.

**BESTION, 2027-01-01.** Michael asked for the Chinese years cartridge in the drawer with the others, which makes nine. It is an early build with no manual yet, so its controls lie on the table instead. It is not on the RetroVerse 2600 page, so its entry is in `tools/games.mjs`, and its label is its title screen until it has a painted one.

**Channel 10, 2027-01-02.** The trailers were going up on YouTube two a week, and Michael wondered about streaming them too: in the picture house, or in a repo of their own, or as one more channel on this television, playing at random. The picture house is for old films as a 2600 would show them, so they went here.

**Came back.** Coming Attractions, on channel 10. It plays the smaller copies that are already on the games' own pages, so there is no server and no second set of films. The order is shuffled each time round, and comes from the clock, so everyone sees the same trailer at the same moment. Five seconds of a painting and a name come before each, which also gives the film time to load. **Play** takes you from a trailer to its cartridge. Trailerwright publishes the list, so a new trailer needs no change here. The films are wider than the television, so there is a dark band above and below. Press 0 for it.

**The sound.** Michael tried it and heard nothing until the radio had been on. A browser allows no sound before a click, so the television starts silent, and only the **Sound on** button or a trip to the radio woke it. Now the first click or key anywhere brings the sound up, on every channel, and the glass says CLICK FOR SOUND until then. Turned off by hand, it stays off.

**Broken sound in Safari.** Michael tried four browsers and heard the trailers break up in Safari. The page kept each film in step with the clock by changing its speed a little, many times a second, and Safari stumbles at each change. In its engine that was 44 changes in 27 seconds. A trailer now starts in the right place and plays straight through, and the original film on channel 9 changes speed only when it is a quarter of a second out.

It was not much better, he said. The page's own mixer, which makes the piano and the test tone, was running with nothing to do, and while it runs Safari gives every sound on the page a buffer of about five thousandths of a second. The mixer now sleeps whenever nothing is going through it. Michael listened in Safari again, and it was clean. Safari may have been holding an old copy the time before, so either change could be the one that did it. Both stay.
