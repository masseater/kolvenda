# After the Longest Night MV

曲の再生位置だけを入力にして、毎フレームをWebGL2で描く1ページのMVです。どの位置へ飛んでも同じ絵になります。動画ファイルは使いません。

絵柄は蒔絵と螺鈿です。3Dの場面を「金粉、銀粉、貝の量」として描き、最後の1工程で漆の上の粉と貝片に変えています。

## 動かす

`site/` を任意のHTTPサーバーで配信して `index.html` を開きます。ビルドは要りません。

```sh
cd site && python3 -m http.server 8123
```

## 構成

| ファイル | 受け持ち |
| --- | --- |
| `site/score.json` | 曲の音符と音量の推移 |
| `site/land.png` | 雪山と湖の標高 |
| `site/js/shots.js` | カット割り、カメラ、白鳥の配置。1カットが `shot(開始小節, 終了小節, …)` 1つ |
| `site/js/palette.js` | 場面ごとの材料の量。3つの数は順に金、銀、貝で、3つとも1にすると卵の殻の白、0なら漆の地。`lacquer` は漆の色、`sun` は日の出の色 |
| `site/js/world.js` | 空、山、雲海、水面、星、オーロラの描画。`POST_FS` が粉と貝と漆に変える工程 |
| `site/js/swan.js` | 白鳥の形と羽ばたき |
| `site/js/land.js` | 地形、雲、粉の粒、貝の割れ目のテクスチャ |
| `site/js/stage.js` | 群れ、星、しぶき、オーロラの部品 |
| `site/js/score.js` | 時刻から音符を引く |
| `site/js/sheet.js` | 最初と最後の漆の板に入れる題字 |
| `site/js/player.js` | 音声の再生と時計 |
| `site/js/main.js` | 画面の大きさ、操作、画質の自動調整 |

## 作り直す

- 曲を直したら `../source` で `trance visual <score.jsonの出力先>` を実行し、MP3も差し替えます。
- 指定した小節の画面を1枚に並べるには、`build/` で `. ./r.sh; r out 8,96,136 960 540 3` を実行します。Playwright付きのChromiumが要ります。
- `build/page.cjs out 480 270 play` は再生、シーク、一時停止、最後までの動作を確かめます。
- `build/sync.cjs` はMP3と `score.json` の音の位置のずれを測ります。
- `build/landform` は `land.png` を作るRustのプログラムです。
