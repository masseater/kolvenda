# N29のミュージックビデオ

ブラウザで再生する3分19秒の映像。動画ファイルではなく、曲の再生時刻から毎コマを描く。同じ時刻なら必ず同じ絵になる。

## 絵の決まり

- 20世紀半ばのロンドン交通ポスター風。墨、紺緑、青灰、赤、朱桃、黄、生成りの7色のインクだけを使う。
- `ink.js` が各画素を2〜3色のインクの混合比に分け、粒の模様でどれか1色に置き換える。中間色は粒の密度だけで見せる。
- 夜明けでは、絵はそのままで7色の表示色だけを差し替える（`PAL`）。
- 黒いボブで黄色いコートの人物と、刈り上げで青灰のコートの人物が深夜バスで隣り合う。黒いボブの人物は71小節で降車ボタンを押して降り、74小節で全編が巻き戻り、今度は降りずに夜明けまで乗る。

## ファイル

| 場所 | 中身 |
|---|---|
| `site/index.html` と `site/js/main.js`、`player.js` | 画面、操作、音の再生 |
| `site/js/shots.js` | 何小節目にどの場面を出すかの表 |
| `site/js/scenes1.js`〜`scenes3.js` | 場面（0〜24、24〜76、76〜112小節） |
| `site/js/people.js`、`props.js`、`letters.js` | 人物、バスと街、街の形をした文字 |
| `site/js/core.js`、`draw.js`、`show.js` | 時刻と打点、図形、場面の切り替えと巻き戻し |
| `site/data.json` | 楽譜から書き出した打点。`build/data.py` で作り直す |
| `site/sheet.html` | 点検用。公開するときは含めない |

## 直し方

曲を直したら、打点を書き出し直して `N29.mp3` を `site/n29.mp3` に置き換える。最後の数字はMP3の長さ（秒）。

```sh
python build/data.py <曲のsource> <ミックス前の音の.npyがある場所> site/data.json 199.70
```

絵を直したら、小節を指定して並べた画像で確かめる。

```sh
node build/sheet.cjs site out.png 480 6 0.5 24.4 71.3 108.7
node build/live.cjs site shot
```

`live.cjs` は幅1200 pxと375 pxで再生、一時停止、終了を試す。どちらもPlaywrightが要る。

## 素材

絵は全部プログラムで描いた。書体はCabin（SIL Open Font License、`site/fonts/OFL.txt`）。
