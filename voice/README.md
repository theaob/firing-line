# Voices

Everybody in the game speaks a made-up language until there is a recording for a line.

- `lines.csv` lists every spoken line: the mission, who says it, the words, and the file name the recording has to have. It opens in any spreadsheet.
- Put the recordings in this folder as MP3 files, for example `wren-1a2b3c.mp3`.
- Run `node voice/build.js`. It lists the recordings in `js/voices.js`, and from then on the game plays them. The mouths move for as long as the recording lasts. Lines without one keep the made-up language, so you can add them a few at a time.
- The file name comes from the words of the line. If a line is changed, its recording needs the new name from `lines.csv`; the script says which recordings no longer fit.
