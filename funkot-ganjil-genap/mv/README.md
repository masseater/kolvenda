# GANJIL GENAP MV

ブラウザがその場で描く3分59秒のMV。動画ファイルは使わない。`site/`がそのまま再生ページになる。

## 絵

車も街も人形も、屋台の布幕（spanduk pecel lele）の手描き絵として描く。昼は不透明な布、夜は内側から光る灯籠になる。青い車が奇数、桃色の車が偶数。

| 小節 | 区間 | 場面 |
| --- | --- | --- |
| 0 | INTRO | 屋台の幕に、放送の単語と同じ時刻で絵が描かれる。日付は22日、偶数 |
| 8 | BEAT | 題字が立つ通りを2台が走る |
| 16 | CHANT | 掛け声の数字が市松の床に立つ |
| 24 | SPLIT | 左右の音の順番どおりに数字の柱を通る2画面 |
| 32 | LOCK | 交差点。車の軌跡が布の織り目になる |
| 48 | CUT | 赤信号の秒読み |
| 52 | CHORUS | 夕方から夜へ走る。歌詞は道路の看板 |
| 68 | DUTCH | ondel-ondelの踊り |
| 84 | MACET | 渋滞。クラクションの音で吹き出しが出る |
| 88 | JAM | 渋滞の屋根が16ステップのシーケンサーになる |
| 104 | DUET | 2台がウインカーで会話する |
| 112 | GAS | 加速 |
| 120 | FINAL | 朝日の通り。128小節からモナスの広場と花火 |
| 136 | LIFT | 車が空へ浮き、8の字を描く |
| 152 | OUTRO | 屋台へ戻り、日付が23日、奇数に変わる |

## 直し方

| 直すもの | ファイル |
| --- | --- |
| 場面、カメラ、動き | `site/js/scenes.js` |
| 手描き絵 | `site/js/art.js` |
| 車や建物の形 | `site/js/models.js` |
| 光と布の質感 | `site/js/gl.js` |
| 歌詞の和訳、区間名、テンポ | `site/js/score.js` |
| 再生と音の同期 | `site/js/player.js` |
| 操作部と放送の字幕 | `site/js/ui.js`、`site/index.html` |

`site/`でHTTPサーバーを動かして開く。点検の道具は`http://127.0.0.1:8137/`を見に行き、`build/test.html`を`site/`へ写してから使う。

```sh
python3 -m http.server 8137 --bind 127.0.0.1 --directory site
node build/sheet.cjs out.png 960 540 6 0-168/1
node build/ui.cjs
```

曲を直したら、音符と歌詞の時刻、音量の変化を書き出し直し、mp3を差し替える。

```sh
funkot score <dir>
python build/data.py <dir>/score.json <renderのフォルダ> site/data.json
```

画面の日本語を増やしたら、`build/fonts.py`でPotta Oneを切り出し直す。引数はfontsourceの`potta-one-japanese-400-normal.woff2`と`site`。

## 実測値

- テンポ表と曲の拍のずれ: 最大0.0005秒
- mp3の復号の遅れ: 0サンプル、長さ239.620秒
- 点検した画面: 1280×720、390×844、844×390。横あふれとJavaScriptのエラーなし
- 実機のGPUでの速さは測っていない。描画が遅いときは解像度を自動で下げる

## 素材

three.js 0.187.0（MIT）、Titan OneとPotta One（SIL Open Font License 1.1）。許諾文は`site/licenses.txt`。絵はすべてコードで描いた。
