"""Speaks every line in lines.csv that has no recording yet, with the Kokoro speech model, and writes voice/<id>.mp3.

    pip install sherpa-onnx numpy soundfile      (ffmpeg has to be installed as well)
    python voice/speak.py <folder with the model> [part/of, for example 1/2]
    node voice/build.js

The model is kokoro-multi-lang-v1_0 from https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models (Apache 2.0).
Files that are there already are left alone, so your own recordings stay. Delete a file to have it spoken again.
The model leaves out words that its dictionary does not have. They are added in words-us.txt and words-gb.txt; what is still missing is reported first.
"""
import csv, os, re, subprocess, sys
import numpy as np
import sherpa_onnx

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 24000
# who sounds like whom: voice number in the model, American or British dictionary, speed, pitch
CAST = {
    'wren': (3, 'us', .95, 1), 'juno': (2, 'us', 1.02, 1), 'sable': (21, 'gb', .97, 1), 'bell': (25, 'gb', 1.06, 1), 'rook': (16, 'us', 1.03, 1),
    'marr': (29, 'us', 1.0, 1), 'reyne': (30, 'us', 1.0, 1), 'halden': (24, 'gb', 1.0, 1), 'crane': (22, 'gb', 1.0, .97), 'broker': (14, 'us', .95, .92),
    'marrow': (33, 'us', 1.0, 1), 'hat': (17, 'us', .92, 1), 'hare': (18, 'us', 1.06, 1.06), 'commodore': (27, 'gb', .95, .97), 'narrator': (26, 'gb', .98, 1),
    'keeper': (20, 'gb', .86, .95), 'dealer': (5, 'us', 1.02, 1), 'door': (11, 'us', .98, .95), 'talk_for': (32, 'us', .95, 1), 'talk_lan': (35, 'us', 1.02, 1), 'talk_noo': (41, 'us', 1.05, 1)}
RADIO = 'highpass=f=260,highpass=f=260,lowpass=f=3700,acompressor=threshold=-24dB:ratio=3:attack=4:release=90'
SPEAKER = 'highpass=f=380,lowpass=f=3200,acompressor=threshold=-24dB:ratio=4:attack=4:release=90,aecho=0.9:0.7:90|170:0.28|0.16'
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()


def number(n):
    return ONES[n] if n < 20 else ('twenty', 'thirty')[n // 10 - 2] + ('-' + ONES[n % 10] if n % 10 else '')


def spoken(text):
    t = re.sub(r'\([^)]*\)\s*', '', text)  # (loudspeaker) says how, not what
    t = t.replace('’', "'").replace('"', '').replace('“', '').replace('”', '').replace('KTL 4471', 'K T L, forty-four seventy-one').replace('YOUR', 'your').replace('Reyne', 'Rain').replace('Ssh', 'Shh')
    t = re.sub(r'\b\d{1,2}\b', lambda m: number(int(m.group())), t)
    assert not re.search(r'\d', t), t
    return t


ENGINES = {}


def engine(model, lang, threads):
    if lang not in ENGINES:
        p = lambda f: os.path.join(model, f)
        k = sherpa_onnx.OfflineTtsKokoroModelConfig(model=p('model.onnx'), voices=p('voices.bin'), tokens=p('tokens.txt'), data_dir=p('espeak-ng-data'), lexicon=p(f'lexicon-{lang}-en.txt') + ',' + os.path.join(HERE, f'words-{lang}.txt'), lang='en-us' if lang == 'us' else 'en-gb')
        ENGINES[lang] = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=k, num_threads=threads), max_num_sentences=1))
    return ENGINES[lang]


def missing(model):
    """Words in the lines that would be left out."""
    have = {k: {x.split(None, 1)[0].lower() for f in (os.path.join(model, f'lexicon-{k}-en.txt'), os.path.join(HERE, f'words-{k}.txt')) for x in open(f, encoding='utf-8') if x.strip()} for k in ('us', 'gb')}
    return sorted({(CAST[w][1], q.lower()) for _, w, t, _ in lines() for q in re.findall(r"[A-Za-z']+", spoken(t)) if q.lower() not in have[CAST[w][1]]})


def trim(x, lead, tail):
    loud = np.flatnonzero(np.abs(x) > .012)
    if not len(loud):
        return x
    return x[max(0, loud[0] - int(lead * SR)):loud[-1] + int(tail * SR)]


def ffmpeg(x, *args, out='-'):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', *args, out], input=x.astype('<f4').tobytes(), stdout=subprocess.PIPE, check=True)
    return np.frombuffer(r.stdout, '<f4').copy() if out == '-' else None


def level(x, want=.1):
    """The same loudness for everybody, measured where somebody is speaking."""
    n = int(.05 * SR)
    f = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, max(1, len(x) - n), n)])
    f = f[f > f.max() * .15]
    x = x * (want / np.sqrt((f ** 2).mean()))
    return np.where(np.abs(x) > .7, np.sign(x) * (.7 + .28 * np.tanh((np.abs(x) - .7) / .28)), x)


def tape(x):
    """An old reel-to-reel: no highs, a little wow and flutter, hiss and crackle all the way through."""
    x = np.concatenate([np.zeros(int(.3 * SR), np.float32), level(x), np.zeros(int(.35 * SR), np.float32)])
    t = np.arange(len(x)) / SR
    x = np.interp(np.arange(len(x)) + 26 * np.sin(t * 2 * np.pi * .9) + 3.5 * np.sin(t * 2 * np.pi * 7.3), np.arange(len(x)), x)
    r = np.random.default_rng(len(x))
    hiss = r.normal(0, .009, len(x))
    for i in r.integers(0, len(x) - 200, int(len(x) / SR * 7)):
        hiss[i:i + 60] += r.uniform(.04, .12) * np.exp(-np.arange(60) / 9) * r.choice([-1, 1])
    return ffmpeg((np.tanh(x * 2.2) / 1.9 + hiss).astype(np.float32), '-af', 'highpass=f=240,lowpass=f=3100,lowpass=f=3100', '-f', 'f32le')


def speak(model, who, how, text, threads=2, speed=1.0):
    sid, lang, rate, pitch = CAST[who]
    rate *= speed * (1.05 if text.endswith('!') else 1)
    parts = [p for p in re.split(r'…\s*', spoken(text)) if re.search(r'\w', p)]  # somebody stops to think: a real pause
    out = []
    for i, p in enumerate(parts):
        more = i < len(parts) - 1
        a = engine(model, lang, threads).generate(p.strip() + ('...' if more else ''), sid=sid, speed=rate / pitch)
        x = trim(np.array(a.samples, dtype=np.float32), .03, .06)
        out += [x] + ([np.zeros(int(.34 * SR), np.float32)] if more else [])
    x = np.concatenate(out)
    if pitch != 1:
        x = np.interp(np.arange(0, len(x) - 1, pitch), np.arange(len(x)), x).astype(np.float32)
    if how == 'tape':
        x = tape(x)
    elif how == 'loudspeaker':
        x = ffmpeg(np.concatenate([x, np.zeros(int(.25 * SR), np.float32)]), '-af', SPEAKER, '-f', 'f32le')
    elif how == 'radio':
        x = ffmpeg(x, '-af', RADIO, '-f', 'f32le')
    return level(x)


def save(x, path):
    ffmpeg(x, '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', '-f', 'mp3', out=path + '.part')
    os.replace(path + '.part', path)


def lines():
    with open(os.path.join(HERE, 'lines.csv'), encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            yield r['How'], r['File name'].rsplit('-', 1)[0], r['Line'], r['File name']


if __name__ == '__main__':
    part, of = map(int, (sys.argv[2] if len(sys.argv) > 2 else '1/1').split('/'))
    gone = missing(sys.argv[1])
    if gone:
        sys.exit('Not in the dictionary, add to voice/words-*.txt: ' + ', '.join(f'{w} ({k})' for k, w in gone))
    todo = [q for q in lines() if not os.path.exists(os.path.join(HERE, q[3]))]
    todo = sorted(todo, key=lambda q: CAST[q[1]][1])  # one dictionary after the other
    for how, who, text, name in todo[part - 1::of]:
        x = speak(sys.argv[1], who, how, text, max(1, (os.cpu_count() or 2) // of))
        save(x, os.path.join(HERE, name))
        print(f'{len(x) / SR:5.1f}s {name} {text}', flush=True)
