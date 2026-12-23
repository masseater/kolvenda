# RSVP 0 MV

ブラウザがその場で描く1ページのMV。動画ファイルは使わない。曲の譜面データ（ドラム2855打、歌詞、旋律、終盤の編集リスト）から毎フレームの絵を計算するので、どの位置へ移動しても同じ絵になる。

- `site/`: 公開しているページ一式。`t.html`と`m.html`は点検用で公開していない。
- `site/js/film.js`: 写真38種。ドラムの切り出し位置1つにつき1種。`site/js/scenes.js`: 小節ごとの展開。`props.js`: 部屋と小物。`post.js`: 仕上げ処理。`player.js`: 音と時計。`main.js`: 操作。
- `build/data.py`: 曲のソースから`data.json`を作る。`build/three-entry.js`: three.js 0.187.0から使う部品だけをesbuildでまとめる。`build/fonts.py`: 画面の文字だけのフォントを作る。画面の文言を変えたら実行する。

## 点検

`build/serve.py`でポート8123に配信してから使う。パスは`~/mv`に置いた前提。

- `node build/sheet.cjs 出力.png 640 360 5 21.3 78.4`: 指定した小節のコマを並べる。
- `node build/flow.cjs`: 再生、移動、停止、終了画面、出席する、音とドラム譜のずれ。
- `node build/lum.cjs normal`、`calm`: 画面全体の明るさの変化。
- `node build/cost.cjs`: 描画命令の数とJavaScriptの時間。
- `node build/states.cjs`: WebGLなし、音声の読み込み失敗、動きを減らす設定、スマホ横。
