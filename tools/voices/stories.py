# Records the words of the kids' story books in both voices, one small sound file for each page.
#   node tools/voices/story-words.mjs            writes story-words.json: { file name: words }
#   python tools/voices/stories.py PART PARTS    records its share of the ones not made yet
# The file's name comes from the words (js/core/recordings.js), so changed words never play an old recording.
import json, os, pathlib, re, subprocess, sys
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))
from names_ipa import SAY

VOICES = {"af_heart": pathlib.Path("voices/stories"), "am_michael": pathlib.Path("voices/stories-male")}
RATE = 24000


# Words that are spelled one way and said two ways, as the stories use them.
def spell(t):
    t = t.replace("LORD", "Lord").replace("GOD", "God")
    t = re.sub(r"\bbows\b", "Qbows", t)
    t = re.sub(r"\blive\b", "Qlive", t)
    t = re.sub(r"\b(save|their|many|our|your) lives\b", r"\1 Qlivesn", t)
    t = re.sub(r"\blives\b", "Qlives", t)
    t = re.sub(r"\btears (his|her|their)\b", r"Qtears \1", t)
    t = t.replace("hear it read", "hear it Qread")
    return t.replace("“", '"').replace("”", '"').replace("‘", "'").replace("—", ", ")


NAMES = re.compile(r"\b(" + "|".join(sorted(SAY, key=len, reverse=True)) + r")((?:’s|’)?)(?![A-Za-z])")


# The sounds of a sentence, with the names said the way churches say them.
def sounds(text, letters):
    out = ""
    for i, part in enumerate(NAMES.split(spell(text))):
        if i % 3 == 1:
            out += SAY[part]
        elif i % 3 == 2:
            if part == "’s":
                out += "ᵻz" if out[-1] in "szʃʒ" else "s" if out[-1] in "ptkfθ" else "z"
        elif part.strip():
            said = letters.phonemize(part, "en-us").strip()
            out += (" " if part[0] == " " else "") + said + (" " if part[-1] == " " else "")
        else:
            out += part
    return re.sub(r" +", " ", out).strip()


def main():
    part, parts = int(sys.argv[1]), int(sys.argv[2])
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    voice = ort.InferenceSession("tts/kokoro-v1.0.onnx", options, providers=["CPUExecutionProvider"])
    kokoro = Kokoro.from_session(voice, "tts/voices-v1.0.bin")
    words = json.load(open(HERE / "story-words.json", encoding="utf8"))
    missing = []
    for speaker, folder in VOICES.items():
        folder.mkdir(parents=True, exist_ok=True)
        missing += [(speaker, folder / f"{name}.m4a", text) for name, text in words.items()]
    for speaker, file, text in missing[part::parts]:
        if file.exists():
            continue
        audio, _ = kokoro.create(sounds(text, kokoro.tokenizer), voice=speaker, speed=0.92, is_phonemes=True)
        audio = np.concatenate([audio, np.zeros(RATE // 5, "float32")]).astype("float32")
        shape = ["-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-"]
        loud = ["-af", "loudnorm=I=-18:TP=-2", "-ar", str(RATE)]
        save = ["-c:a", "aac", "-b:a", "32k", "-movflags", "+faststart", str(file)]
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *shape, *loud, *save], input=audio.tobytes(), check=True)


if __name__ == "__main__":
    main()
