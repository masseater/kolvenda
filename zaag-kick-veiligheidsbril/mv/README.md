# VEILIGHEIDSBRIL MV

曲「VEILIGHEIDSBRIL」に合わせて、ブラウザがその場で描く3Dのミュージックビデオ。動画ファイルは使わない。3分5秒。

安全標識のピクトグラムが黄色い安全メガネをかけて標識から抜け出し、のこぎりで何でも切る。1拍のキック数と、切れる回数や並ぶ木の数が一致する。非常口の標識の緑の人が相棒になり、フィナーレでは2人で丸太を挽く。

## 再生する

`site/`をHTTPサーバーで配信して開く。スペースキーで停止と再開、左右キーと下ののこぎりの刃で頭出しができる。

```
npx http-server site
```

## ファイル

| 場所 | 中身 |
| --- | --- |
| `site/` | 完成品。`index.html`、`mv.js`、曲のmp3 |
| `src/director.js` | どの拍でどの場面を出すかの一覧と、画面全体を切る演出 |
| `src/shots.js` | 場面 |
| `src/cast.js` | 人、のこぎり、標識、メガネ |
| `src/kit.js` | 材質、部品の描画、文字 |
| `src/time.js` | キックの時刻と、のこぎりを挽く動き |
| `src/render.js`、`src/main.js` | 描画の土台、再生ボタンや頭出し |
| `src/data.json`、`src/glyphs.json` | 曲の打点と文字の輪郭。`build/data.mjs`が作る |
| `build/` | 書き出しと検査 |

映像は曲の再生位置だけから決まるので、どこへ飛んでも同じ絵になる。場面の時刻は拍で数え、1拍は0.3秒。

## 作り直す

```
npm ci
./build/build.sh
```

曲を変えたときは、`../source`のプログラムが書き出す`plan.json`と音声から打点を作り直し、`site/`のmp3も差し替える。

```
node build/data.mjs <plan.json> <master.wav>
```

## 検査

Playwrightを使う。先に`build.sh`を実行する。

- `node build/sheet.cjs shots/a.jpg 480 270 4 126 207`：指定した拍の絵を並べた画像を作る
- `node build/flash.cjs 30`：全編を描き、強い点滅、真っ黒なコマ、エラーを調べる
- `node build/play.cjs`：再生、頭出し、停止、終わりの動きをPCとスマホの画面幅で試す

2026-12-22の版は30コマ毎秒の全5,544コマで、強い点滅、真っ黒なコマ、エラーのどれもなかった。描画はソフトウェア処理で確かめたので、実機での滑らかさは未確認。

## 素材

three.js（MIT）、opentype.js（MIT）、Barlow Condensed（SIL OFL 1.1）、BIZ UDPGothic（SIL OFL 1.1）。曲の素材は1つ上の`README.md`にある。
