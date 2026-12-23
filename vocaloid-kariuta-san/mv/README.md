# 仮歌さん MV

動画ファイルは使わず、曲の再生位置だけを入力にして毎フレーム描く1ページのMVです。どの位置へ飛んでも同じ絵になります。

## 動かす

`site/` を任意のHTTPサーバーで配信して `index.html` を開きます。ビルドは要りません。

```sh
cd site && python3 -m http.server 8123
```

## 構成

| ファイル | 受け持ち |
| --- | --- |
| `site/data.json` | 歌詞の1音ごとの位置と長さ、音程、母音、ドラムの打点、音量の推移 |
| `site/js/core.js` | 時刻からビート、音量、発音中の母音を引く |
| `site/js/player.js` | 音声の再生と時計、歌声の消去 |
| `site/js/girl.js` | 主役の絵。配色は `PAL`、口の形は `M` |
| `site/js/props.js` | 窓、ボタン、テープ、判子、ラップの絵札 |
| `site/js/gl.js` | WebGL2の背景9種と後処理 |
| `site/js/scenes1.js` | 冒頭から1番まで |
| `site/js/scenes2.js` | 1番のサビ前、1番と2番のサビ |
| `site/js/scenes3.js` | 間奏、ラップ、2番のサビ前、落ちサビ前 |
| `site/js/scenes4.js` | 最後のサビから終わりまで |
| `site/js/main.js` | 画面の大きさ、操作、画質の自動調整 |

位置の単位は16分音符1つ（0.09375秒）です。

## 作り直す

- 曲を直したら `build/data.py` で `data.json` を、`build/inst.py` で音声を作り直します。音声の204.5秒以降には、サビの歌声を抜いた6秒ぶんの伴奏が2つ続きます。
- 画面の文字を足したら `build/fonts.py` を実行します。使う文字だけをフォントに入れているためです。
- `build/sheet.cjs` は指定した位置の画面を1枚に並べます。例: `node sheet.cjs out.png 960 540 5 624 640 656`

## 動画に書き出す

`build/movie.sh` が全コマを描いて曲を合わせ、1920×1080、60fpsのMP4を1本作ります。Playwright付きのChromium、ffmpeg、fdkaacが要ります。

```sh
build/movie.sh ../kariuta-san.wav ../kariuta-san-mv.mp4 /tmp/seg
```

- 240コマごとに区切って `/tmp/seg` に書き、すでにある区切りは飛ばします。絵を直したら、その場面の区切りだけ消して実行し直します。ファイル名は先頭のコマ番号で、位置（16分音符単位）に5.625を掛けた値がコマ番号です。
- 曲は204秒ですが、最後の一文を読めるように207.5秒まで描き、音は無音で伸ばします。
- `CRF=20 build/movie.sh …` のように画質を変えられます。初期値は18です。
- 音声の変換にはfdkaacを使います。ffmpeg 6.1の標準AACはこの曲で最大1.71まで振り切れ、割れる箇所が出ました。
- `build/checkmovie.py` はコマ数、間隔、区切りの継ぎ目、音のずれと最大音量を調べます。
- `build/checksync.cjs` は指定したコマをその場で描いた絵と比べ、前後2コマまでのずれを調べます。
- `build/one.cjs` は指定した位置の静止画を1枚ずつ書きます。

フォントはZen Kaku Gothic New、Yusei Magic、WDXL Lubrifontで、いずれもSIL Open Font Licenseです。
