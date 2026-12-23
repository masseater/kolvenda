# five finger discount のMV

曲の再生に合わせて、ブラウザが全カットをその場で描く1ページ。動画ファイルはない。中身は`site/`にまとまっている。

## 見る

`mv/`で`python3 -m http.server 8124 --bind 127.0.0.1`を実行し、`http://127.0.0.1:8124/site/index.html`を開く。

クリックか空白キーで再生と停止、左右キーで5秒移動、Homeで先頭、Fで全画面、Mで消音。OSの「視差効果を減らす」設定を入れると、点滅と画面の揺れを止めて再生する。

## 仕組み

- 位置の単位は16分音符。`js/core.js`の`edit`が曲のスタッター・停止・逆再生を、`chop`が切り刻みの順番を映像の時刻に写す。1コマの絵は曲の位置だけで決まるので、どこから再生しても同じ絵になる。
- `song.json`は曲のプログラムが書き出した全イベントの時刻表。曲を直したら`source/`で`target/release/ffd events ../mv/site/song.json`を実行し、mp3も差し替える。

| ファイル | 中身 |
|---|---|
| `js/act1.js`〜`act5.js` | 各小節の場面 |
| `js/store.js`、`sets1.js`、`sets2.js` | 店、宇宙、バス、聖歌隊などの背景 |
| `js/cast.js`、`rig.js` | 店員、手、5つの商品とその動き |
| `js/type.js`、`bg.js`、`paint.js` | 歌詞、値札、レシート、柄、商品の絵 |
| `js/gfx.js` | 輪郭線、網点、画面効果 |
| `js/show.js`、`player.js`、`main.js` | 場面の選択、音声、画面の操作 |
| `js/three.js` | three.js 0.187.0を1ファイルにまとめたもの |

## 点検

上のサーバーを8124番で動かしたまま、`mv/`で実行する。Playwrightが要る。

| コマンド | 内容 |
|---|---|
| `node build/sheet.cjs out.jpg 8-16/4 400 8` | 8〜15小節を4ステップごとに並べた画像 |
| `bash build/all.sh` | 全編を1拍ごとに並べた画像（`mv/`の1つ上に出る） |
| `node build/pure.cjs 0-200` | 再生順を変えても同じ絵になるか |
| `node build/play.cjs out` | 実際の再生、停止、シーク、終了画面、音と絵のずれ |
| `node build/views.cjs out` | スマホの縦横、横長、動きを減らす設定 |
| `node build/flash.cjs` | 1秒に3回を超える点滅がある小節 |

画面に出す文字を変えたら`python3 build/fonts.py <@expo-google-fontsの場所> <pyftsubsetの場所>`でフォントを作り直す。
