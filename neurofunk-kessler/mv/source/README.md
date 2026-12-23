# KESSLER のMVの作り直し方

1920×1080、30 fps、5,793コマ、3分13秒。絵はすべてこのプログラムが計算して描く。実写素材、映像生成AI、既製の3Dモデルは使っていない。

## 手順

Rust、ffmpeg、fdkaac（Ubuntuのパッケージ名も `fdkaac`）を入れたLinuxで、`kessler.wav` と `stems_midi_source.zip` を展開した `stems/` を同じフォルダに置き、次を実行する。

    ./make.sh <そのフォルダ>

4コアで数時間かかる。途中で止めても、同じコマンドで描けていないコマから再開する。

一部のカットだけを描き直すときは、`frames/` から該当するコマのJPEGを消して同じコマンドを実行する。

下描きは幅とサンプル数を下げて描く。

    target/release/film . song draft 480 3 1

カット名を最後に足すと、そのカットだけを描く。

    target/release/film . song draft 480 3 1 "title breaks,train"

## ブラウザで見るページ

`kessler_mv.mp4` ができたあと、Node.js を入れて `./web.sh` を実行すると、`site/` にページ一式ができる。Artifactは1版あたり合計256 MiB、1回の送信64 MiBまでなので、動画を約8 MBずつに分け、数回に分けて送る。圧縮で暗い背景にブロックが出ないように、ページ用の動画は粒状感を配布用MP4の45%に弱めてある。ページの元は `web/player.html` で、ハードテクノのMV（`hard-techno-zuendfolge/mv/source/player.html`）の再生の仕組みを使っている。

`node web/shot.cjs site <画像の出力先> 30 90` は、ページを実際に再生して指定した秒の画面を撮る（Playwrightが要る）。

## 直す場所

| 変えたいもの | ファイル |
| --- | --- |
| カットの順番、長さ、カメラ、光の向き | `src/director.rs` |
| 衛星、ロケット、破片の形 | `src/kit.rs` |
| 金属箔や太陽電池の質感、光の計算 | `src/render.rs` |
| 地球 | `src/earth.rs` |
| 衝撃波の実験映像 | `src/gas.rs`、`src/wave.rs`、`src/lab.rs` |
| 地球を覆う破片の群れ | `src/planet.rs` |
| 題字 | `src/title.rs` |
| 左下の破片の数、粒状感、最後の暗転 | `src/reel.rs` |
| 曲から拍と音量を読む処理 | `src/signal.rs` |

曲の長さや拍を変えたら、曲のプログラムが書き出す `plan.json` を `song/` に置き直す。

## 仕上がりの検査

    ffmpeg -v error -i kessler_mv.mp4 -vf "signalstats,metadata=print:file=-" -an -f null - | grep -E "YAVG|YDIF" > st.txt
    node an.mjs st.txt song/plan.json

キックとスネアの位置での画の変化量、真っ暗が続く区間、激しい明滅を調べる。`sheet.sh <コマのフォルダ> <出力先>` は一覧画像を作る。

## 素材の出所

| 素材 | 入手元 | ライセンス |
| --- | --- | --- |
| 地表の画像 | npm の `three-globe` | MIT |
| 雲、夜の街明かり、海の画像 | npm の `earth-visualization` | MIT |
| 題字の書体 Syncopate | npm の `@fontsource/syncopate` | Apache-2.0 |
| 数字の書体 B612 Mono | npm の `@fontsource/b612-mono` | OFL-1.1 |
