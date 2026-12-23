# Stay on the Line のMV

動画ファイルは使わず、曲の再生位置からブラウザが全カットをその場で描く（three.js 0.186.1、WebGL2）。どの位置へ飛んでも同じ絵になる。

## 絵の決まり

- 5本の電線は五線譜、鳥は音符。電線5本、キック5発、「please stay on the line」の5語を対応させている。
- 白い鳥は、保留のまま待っている電話の相手。最後まで線の上に残り、曲が終わっても画面に居続ける。
- 電話機そのものは映さない。天気で区間を分ける（霧、青空、砂嵐、雨の夜、赤い朝日、金色の空、霧）。
- 肩の赤は、ハゴロモガラスがさえずるときに肩羽を広げる動作に合わせ、曲中の「hey」で出す。

## 直す場所

| 直したいもの | ファイル |
| --- | --- |
| カット割り、カメラ、文字の出し方 | `site/js/show.js`（`at(小節, …)` が1カット） |
| 天気と色 | `site/js/env.js` |
| 踊りの振り付け、保留音の音符の並び | `site/js/cast.js` |
| 鳥の形と羽の色 | `site/js/bird.js` |
| 大群の動きと、群れが作る文字や鐘の形 | `site/js/flock.js` |
| 電線の揺れ、電柱、湿地、街、雨 | `site/js/world.js` |
| 立体文字、電線の筆記体、ト音記号 | `site/js/letters.js` |
| ボケ、フィルムの粒子、光のにじみ | `site/js/gfx.js` |
| 再生、シーク、画質の自動調整 | `site/js/player.js`、`site/js/main.js` |

曲を直したら `build/data.py` で `site/data.json`（キック、声、保留音などの時刻）を作り直す。`build/glyphs.py` は文字の輪郭を作る。

## 点検

`python3 build/serve.py` で 127.0.0.1:8123 に出したあと、`build/` で次を使う。

- `node sheet.cjs 名前 640x360 4 16-32/0.5` で、指定した小節の絵を1枚に並べる。
- `node flash.cjs 12 24` で、1秒に3回を超えて明暗が反転する面積の割合を出す。
- `node play.cjs 1280 720 p` で、再生、停止、移動、終了を通す。
- `node cost.cjs` で、1コマあたりの計算時間と三角形の数を出す。

## 使ったもの

- three.js（MIT、`site/js/three-LICENSE.txt`）
- Overpass（SIL Open Font License 1.1）
- 曲の素材の出どころは、一つ上のフォルダーの `README.md`
