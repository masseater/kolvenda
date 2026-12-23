# Slack Water のMV

動画ファイルは使わず、曲の再生位置から毎フレームをWebGL2で描きます。同じ位置ならいつも同じ絵になります。

| 場所 | 中身 |
| --- | --- |
| `site/` | 再生ページ一式。このフォルダの中身がそのままページになる |
| `src/film.js` | カット割り（`SHOTS`、小節番号で指定）、歌詞の置き方（`CUES`）、潮と舟の動き |
| `src/palette.js` | 時刻ごとの配色 |
| `src/gl.js` | 地形、海、影、鏡面、仕上げのシェーダー |
| `src/model.js` | 折り紙の舟、鳥、家、灯台、橋 |
| `src/print.js` | 海図の印刷面と文字 |
| `src/main.js` | 再生操作、画質の自動調整 |
| `build/terrain.py` | 海底地形と潮の流れを計算し `site/terrain.json` に書く |
| `build/data.py` | 曲の譜面とステムから `site/data.json` を作る |

## 直し方

1. `src/` を直す。
2. `x/esb/package/bin/esbuild` に [esbuild](https://www.npmjs.com/package/esbuild) を置き、`build/bundle.sh` で `site/app.js` を作り直す。
3. `node build/sheet.cjs out.jpg 480 270 6 0-216/6` で、小節番号を並べた一覧画像を書き出して見る。
4. `node build/play.cjs 1280 720 a` で、再生、移動、停止、最後まで、もう一度を確かめる。`RANGE=0` を付けると途中から読めないサーバーを試せる。

3と4はPlaywrightを使うので、`NODE_PATH=$(npm root -g)` を付ける。`build/terrain.py` と `build/data.py` は `/home/claude/smv` と `/home/claude/liquid` で動かす前提のパスになっている。文字を足したら `build/fonts.sh` の `JP=` にも足して作り直す。

再生ページ: https://claude.ai/artifact/ToXo7PopRdAuVjT1FFoTFn
