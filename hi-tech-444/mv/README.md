# 444人待ち MV

ブラウザがその場で描く 3 分 54 秒の 3D 映像。動画ファイルは使わない。再生は [444人待ち MV](https://claude.ai/artifact/KVqDsgoqWKh3cH2MgwQ6yx)。このページは `site/` の中身をそのまま置いたもの。

再生中のどの瞬間も、曲の位置だけから 1 コマを計算して描く。そのため、どこへ飛ばしても音と絵がそろう。音の位置は曲を書き出した Rust のプログラムが `site/data.json` に出力したもので、録音から推定した値ではない。

## 直す場所

| 変えたいもの | 場所 |
| --- | --- |
| 場面の順番、開始小節、再生バーの色 | `src/show.ts` の `SCENES` |
| 0 から 84 小節の場面 | `src/act1.ts` |
| 84 から 156 小節の場面 | `src/act2.ts` |
| 156 から 196 小節の場面 | `src/act3.ts` |
| 人物、黒電話、ダイヤル、色 | `src/cast.ts` |
| 字幕、足踏み、カメラ、床 | `src/stage.ts` |
| 線、影、網点、受話口の穴 | `src/gl.ts`、`src/shaders.ts` |
| 再生、停止、早送り、音との同期 | `src/player.ts`、`src/main.ts` |
| ボタンと再生バーの見た目 | `site/index.html` |

`src/` を直したら `npm run build` で `site/js/` を作り直す。文字を足したら `npm run font` も実行する。

曲の音符を変えたら、`source/` で `hold film samples out ../mv/site/data.json` を実行し、`site/audio/` の MP3 も差し替える。

## 確かめる

`npm install` のあと、`npm run serve` を動かしたまま次を実行する。`sheet` は ImageMagick を使う。

| コマンド | 内容 |
| --- | --- |
| `npm run types` | 型の検査 |
| `npm run sheet -- 名前 0 196 3.27 400 225 8` | 0 から 196 小節を 3.27 小節おきに並べた一覧を `tools/shots/` に書き出す |
| `npm run one -- 390 844 名前 65.7 127.9` | 指定した小節を 1 枚ずつ書き出す |
| `npm run flash` | 全編を調べ、画面の 9 分の 1 以上の明るさが 1 秒に 3 回を超えて明滅する小節を挙げる |
| `npm run page` | 再生、停止、早送り、消音、終わり、かけ直し、スマホ幅を操作して確かめる |
| `npm run align` | MP3 と WAV の時刻のずれを測る |

`npm install` で入る Playwright のブラウザがないときは `npx playwright install chromium` を実行する。

書体は Dela Gothic One で、使う文字だけを抜き出してある。
