import json, subprocess, sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
out, wav, seg = sys.argv[1:4]
run = lambda *a: subprocess.run(a, capture_output=True, check=True).stdout
i = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", out))
for s in i["streams"]:
    print({k: s.get(k) for k in ("codec_name", "profile", "level", "width", "height", "pix_fmt", "r_frame_rate", "avg_frame_rate", "nb_frames", "duration", "start_time", "color_range", "color_space", "color_transfer", "color_primaries", "sample_rate", "channels", "bit_rate") if s.get(k)})
print("size", int(i["format"]["size"]) / 1e6, "MB", "bitrate", int(i["format"]["bit_rate"]) / 1e6)
pts = np.array(sorted(float(x) for x in run("ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "packet=pts_time", "-of", "csv=p=0", out).decode().replace(",", " ").split()))
d = np.diff(pts)
print("packets", len(pts), "step min/max", d.min(), d.max(), "end", pts[-1])
md5 = lambda f: [l.split(",")[-1].strip() for l in run("ffmpeg", "-v", "error", "-i", f, "-map", "0:v", "-f", "framemd5", "-").decode().splitlines() if not l.startswith("#")]
files = [l.split("'")[1] for l in open(seg + "/list.txt")]
with ThreadPoolExecutor(4) as ex:
    parts = list(ex.map(md5, files))
whole = md5(out)
flat = [h for p in parts for h in p]
print("decoded", len(whole), "same as segments", whole == flat, "segment lengths", sorted({len(p) for p in parts}))
same = [k for k in range(1, len(whole)) if whole[k] == whole[k - 1]]
print("identical neighbours", len(same), same[:5], same[-5:])
pcm = lambda f: np.frombuffer(run("ffmpeg", "-v", "error", "-i", f, "-map", "0:a", "-f", "f32le", "-ac", "2", "-ar", "48000", "-"), np.float32).reshape(-1, 2)
a, b = pcm(out), pcm(wav)
print("audio", len(a) / 48000, len(b) / 48000, "peak", np.abs(a).max(), np.abs(b).max(), "tail peak", np.abs(a[len(b) + 4800:]).max())
for t in (20, 100, 190):
    n = 48000 * 4
    x, y = a[t * 48000 : t * 48000 + n].mean(1), b[t * 48000 : t * 48000 + n].mean(1)
    c = np.fft.irfft(np.fft.rfft(x, 2 * n) * np.conj(np.fft.rfft(y, 2 * n)))
    k = int(c.argmax())
    k = k - 2 * n if k > n else k
    print("lag", t, k, "corr", round(float(c.max() / np.sqrt((x**2).sum() * (y**2).sum())), 5))
