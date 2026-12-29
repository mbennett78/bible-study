# Recorded voices for the kids' story books

`voices/stories` has one small sound file for each page. A file's name comes from the page's exact
words (`js/core/recordings.js`), so an old recording never plays over new words. A page without a
recording is read by the device's own voice.

After adding or changing pages:

1. `node tools/voices/story-words.mjs` lists the words in `story-words.json`.
2. Look for new names, and add how they're said to `names_ipa.py`.
3. `pip install kokoro-onnx==0.7.0 soundfile`, and have `ffmpeg`. Put `kokoro-v1.0.onnx` and
   `voices-v1.0.bin` from the kokoro-onnx project's `model-files-v1.0` release in a folder named `tts`.
4. `python tools/voices/stories.py 0 1` records only what is missing. For many pages, run four at
   once: `stories.py 0 4`, `1 4`, `2 4` and `3 4`.
5. Once every story in a book of the Bible is recorded, add the book to `RECORDED` in
   `js/core/recordings.js`. The speaker shows only on those.
6. `npm test` names any page still without a recording, and any file to delete.

The voice is `af_heart` from Kokoro-82M (hexgrad, Apache License 2.0), a computer-made voice whose
license allows sharing what it makes. The words are the app's own, with quotes from the Berean
Standard Bible, which is in the public domain.
