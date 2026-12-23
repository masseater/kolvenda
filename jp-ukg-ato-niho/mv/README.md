# あと二歩 MV

曲の再生位置だけを入力にして、ブラウザが毎フレーム描く1ページのMVです。動画ファイルは使いません。どの位置へ飛んでも同じ絵になります。

開く先は https://claude.ai/artifact/5czBNgreg6zXJpN7BGQyAR です。直したら同じArtifactに新しい版を重ねます。

## 動かす

`python3 build/serve.py` で `http://127.0.0.1:8123/index.html` が開きます。`dev.html` は点検用で、`go(小節)` を呼ぶとその位置の絵を描きます。Artifactには入れません。

## 直す場所

| 直したいもの | ファイル |
| --- | --- |
| カットの順番、カメラ、歌詞の位置 | `site/js/shots.js`（`shot(開始小節, 終了小節, …)` の一覧） |
| 版の色、空の色、朝と夜 | `site/js/stage.js` の `INKS` と `SKY` |
| 踏切、街、電車 | `site/js/world.js` |
| 二人の体と動き、傘 | `site/js/figure.js` |
| 彼女の顔と口の動き | `site/js/face.js` |
| 縦書きの歌詞、判子 | `site/js/type.js` |
| 木目、版ずれ、にじみ、輪郭線 | `site/js/shaders.js` の `FS_POST` |
| 区間ごとの色の割り当て、縦画面の余白 | `site/js/director.js` |
| 再生、画質の自動調整、操作 | `site/js/player.js`、`site/js/main.js` |

1小節は1.81818秒です。縦画面用の分岐は `S.tall` で探せます。

## 作り直す

- 曲を直したら、`site/audio/ato-niho.mp3` を差し替えて `build/data.py` で `data.json` を作り直します。歌詞の漢字と読みは `data.py` の `LY` にあります。numpy、scipy、soundfileが要ります。
- 画面の文字を足したら `build/fonts.py` を実行します。使う字だけをフォントに入れているためです。fonttoolsとbrotliが要ります。

## 確かめる

どれも `serve.py` を動かしたまま実行します。

- `node build/sheet.cjs 出力.png 640x360 4 8-24/1`：指定した小節の絵を1枚に並べる。縦画面は `390x844`
- `node build/play.cjs`：再生、シーク、終わり、もう一度、スマホ、WebGL2なしの画面を `/tmp/t0.png` から `t7.png` に撮る
- `node build/sync.cjs`：音と表示時刻のずれを測る。`median` から `scriptBufferMs` の2倍を引いた値が実際のずれ
- `node build/perf.cjs`：1コマあたりの計算時間と描画の量
