# PLEASE HOLD の MV

1997年大晦日の英国の文字放送「HOLDFAX」（架空の局）。ブラウン管1台から、テレビの壁、団地の窓明かり、11棟で 07700 900134 を描く街へ引いていく。画面の時計は 23:56:00 に始まり、0時の1秒前に回線が切れる。

`site/` をそのまま配信すれば動く。外部ライブラリは使っていない（WebGL2）。

| ファイル | 中身 |
| --- | --- |
| `site/data.json` | 曲から書き出した拍、ベース、声、電話番号の位置と音量 |
| `site/js/song.js` | 曲の位置（16分音符）から各パートの状態を引く |
| `site/js/tt.js` `font.js` `pages.js` `people.js` | 40×25文字の文字放送。ページ、字形、踊り手 |
| `site/js/gl.js` `shaders.js` `world.js` | 描画。ブラウン管、窓の中、濡れた地面の映り込み、光のにじみ |
| `site/js/sets.js` | 部屋、テレビの壁、団地、街の部品 |
| `site/js/cut.js` | 絵コンテ。区間ごとのカメラと画面。`frame(p)` が p だけで1コマを決める |
| `site/js/player.js` `main.js` | 再生、シーク、画質の自動調整 |

## 作り直し方

曲の作業場（曲の `source/`）で書き出したパートがあるとき、`python build/data.py <曲の作業場>` で `site/data.json` を作り直す。

確認は `python3 build/serve.py` で 127.0.0.1:8130 に配信してから行う。

- `node build/sheet.cjs out.png 800 450 4 41 72-88/2` 小節の位置を指定して静止画を並べる。負の値は終了後の画面
- `node build/flat.cjs out.png title:130` 文字放送の画面だけを並べる
- `node build/flash.cjs 0 239` 全編を30fpsで描き、エラー、1コマの計算時間、点滅の量を調べる

`site/font/dot.woff2` は DotGothic16（SIL OFL 1.1）から使う文字だけを抜いたもの。
