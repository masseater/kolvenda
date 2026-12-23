# MAGNETRON No.5 MV

曲の再生位置から毎フレームを計算して描く、ブラウザ用のMV。動画ファイルは使わない。同じ位置なら必ず同じ絵になるので、途中から再生しても、1コマずつ書き出しても結果は変わらない。

## 中身

- `site/`: ページそのもの。`index.html`、`app.js`（ビルド済み）、`fonts/`、`audio/magnetron-no5.mp3`。
- `src/data.json`: 曲の譜面から作った打点表。位置は16分音符単位。
- `src/shots.js`: 場面の一覧。`add(小節, 描画関数)` で1場面。文字は `T(W, 文字, x, y, 高さ, …)`。
- `src/actors.js`: 電子レンジ、弁当、家電と食べ物の形と動き。`src/world.js`: 台所、舞台、カメラ。
- `src/gfx.js`: 色の版（`PALS`）、輪郭線、網点、版ずれ、紙の粒。`src/kit.js`: 形と文字の部品。
- `src/player.js`: 音の再生と時計。`src/ui.js`: 開始画面と操作バー。

## 作り直し方

Node.js 22以降とPython 3で、このフォルダから実行する。

```sh
npm install
pip install fonttools brotli
python build/fonts.py   # 画面に出す文字を増やしたときだけ
bash build/build.sh     # site/app.js を作る
```

`build/data.py` は `../source/src/score.py` から打点表を作り直す。曲を直したときだけ使う。フォントの元データは npm の `@expo-google-fonts/dela-gothic-one` と `@expo-google-fonts/dotgothic16`（どちらもSIL OFL）で、`npm install` で入る。

## 点検

Playwrightがある環境で、`NODE_PATH=$(npm root -g)` を付けて実行する。

- `node build/sheet.cjs out.png 960 540 3 8.6 50-58:1`: 指定した小節の絵を1枚に並べる。
- `node build/pure.cjs 1`: 順番を変えて描いても同じ絵になるかを確かめる。
- `node build/flash.cjs`: 1秒に3回を超える明暗の点滅がないかを測る。
- `node build/cost.cjs`: 1フレームの計算にかかる時間を測る（描画装置の時間は含まない）。
- `node build/play.cjs 出力先 pc`（スマホ幅は `sp`）: 開始、シーク、停止、最後まで再生、もう一回を通す。
