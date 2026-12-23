# Kerosene Choir MV

曲の再生位置から毎フレームをその場で描く、動画ファイルなしのミュージックビデオ。

## 手元で見る

```sh
python3 build/serve.py
```

http://127.0.0.1:8123/ を開く。

## 曲を差し替える

```sh
cp 新しい曲.mp3 site/audio/kerosene-choir.mp3
python3 build/data.py ../src
```

`data.py` は `../src` の `comp.py`（譜面）と `wave.json`（再生バーの波形）を読み、`site/data.json` を書く。

## カットを直す

カットは `site/js/shots.js` の `sh(開始小節, 終了小節, …)` に 1 行ずつ並ぶ。小節は 0 から数え、110 BPM の 4/4。

| 変えるもの | ファイル |
| --- | --- |
| カットの長さ、カメラ、色 | `site/js/shots.js` |
| 場面の形と明かり | `site/js/sc_*.js` |
| 聖歌隊、炎、共通の形 | `site/js/glsl.js` |
| 線彫りと紙の仕上げ | `site/js/engine.js` |
| 曲名の文字 | `site/js/lettering.js` |
| 再生画面 | `site/index.html`、`site/js/main.js` |

画面の日本語は `site/fonts/zen.woff2` に入っている文字だけ表示できる。文言を変えたらサブセットを作り直す。

## 確かめる

位置は 16 分音符の番号（小節 × 16）で指定する。

```sh
node build/sheet.cjs sheet.png 960 540 4 256 640 900 1408
node build/play.cjs pc 1280 720
node build/play.cjs phone 390 844 touch
node build/sync.cjs
```

- `sheet.cjs`: 指定した位置の絵を 1 枚に並べる
- `play.cjs`: 再生、シーク、一時停止、消音、終了、もう一回再生を順に操作する
- `sync.cjs`: 映像と音のずれを秒で測る
