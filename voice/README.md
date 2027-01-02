# Voices

Every line in the game is a sound file in this folder. They are spoken by a speech model for now, one voice per character, and can be replaced by recordings one line at a time.

## Put a recording in

- `lines.csv` lists every spoken line: the mission, who says it, how it sounds (in person, radio, loudspeaker, tape), the words, and the file name. It opens in any spreadsheet.
- Save the recording as an MP3 under that file name, over the one that is there.
- Run `node voice/build.js`. It writes `js/voices.js`, which tells the game which files there are and how loud each one is from moment to moment, so that the mouths fit. That part needs `ffmpeg`; without it the mouths follow the written words.
- The file name comes from the words of the line. If a line is changed, its recording needs the new name from `lines.csv`; the script says which files no longer fit. A line without a file is shown as a subtitle and the mouth still moves.
- Radio lines have the sound of a radio in the file itself. Give a recording the same treatment, or ask for it to be added.

## Have a new line spoken

1. `node voice/build.js` adds the new line to `lines.csv`.
2. `python voice/speak.py <folder with the model>` speaks every line that has no file yet. The top of the script says what to install and where the model is, and holds the table of who sounds like whom.
3. `node voice/build.js` again.

`words-us.txt` and `words-gb.txt` add names and words that the model's dictionary does not have.

The model is [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), run with [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).
