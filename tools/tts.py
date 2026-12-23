"""Make web/audio/N.mp3 for every string in strings.json that has no clip yet (Piper thorsten-high, CC0)."""
import json, os, sys
from multiprocessing import Pool
import numpy as np, lameenc
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'web', 'audio')
MODEL = os.path.join(ROOT, 'voices', 'de_DE-thorsten-high.onnx')
V = None

def init():
    global V
    from piper import PiperVoice
    V = PiperVoice.load(MODEL)

def make(job):
    i, text = job
    from piper import SynthesisConfig
    pcm = np.concatenate([c.audio_int16_array for c in V.synthesize(text, SynthesisConfig(length_scale=1.1, noise_scale=.5, noise_w_scale=.5))])
    enc = lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(22050); enc.set_channels(1); enc.set_quality(2)
    data = enc.encode(pcm.astype(np.int16).tobytes()) + enc.flush()
    tmp = os.path.join(OUT, f'{i}.mp3.tmp')
    open(tmp, 'wb').write(data); os.replace(tmp, os.path.join(OUT, f'{i}.mp3'))  # never leave a half file
    return i

if __name__ == '__main__':
    S = json.load(open(os.path.join(ROOT, 'web', 'strings.json')))
    jobs = [(i, t) for i, t in enumerate(S) if not os.path.exists(os.path.join(OUT, f'{i}.mp3'))]
    print(len(S), 'strings,', len(jobs), 'to make', flush=True)
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 8, init) as p:
        for n, _ in enumerate(p.imap_unordered(make, jobs, chunksize=4), 1):
            if n % 100 == 0: print(n, flush=True)
    print('done', flush=True)
