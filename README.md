# kolvenda

Opus 5.6 が作った曲のミュージックビデオ。1 曲につき 1 つのフォルダーで、`mv/site/` が再生ページ一式。

## 見る

```sh
node serve.mjs
```

<http://127.0.0.1:8080/> に全曲の一覧が出る。

## 曲

| 曲 | ジャンル | 絵の方式 | 公開中のページ |
| --- | --- | --- | --- |
| [ZÜNDFOLGE 153624](hard-techno-zuendfolge/mv/) | ハードテクノ | 動画 | [Artifact](https://claude.ai/artifact/6K5Q9duQTFQHxxbrqCgdWZ) |
| [KESSLER](neurofunk-kessler/mv/) | ニューロファンク | 動画 | [Artifact](https://claude.ai/artifact/7DbPWcxGYDeyCMt9irnz93) |
| [N29](ukg-n29/mv/) | UKガレージ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/RjPm1fMaFG14A6PwKHuJKM) |
| [After the Longest Night](uplifting-trance-after-the-longest-night/mv/) | アップリフティングトランス | ブラウザ描画 | [Artifact](https://claude.ai/artifact/AVMRPyAg5fvTgma67yFEf5) |
| [Kerosene Choir](dark-synthwave/mv/) | ダークシンセウェーブ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/MA6R4mdhpd4BU18eAvug7o) |
| [仮歌さん](vocaloid-kariuta-san/mv/) | ボカロ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/HokixBhJatMatyEBRKJ2Qn) |
| [もう100円](kawaii-future-bass-mou-100yen/mv/) | kawaii future bass | ブラウザ描画 | [Artifact](https://claude.ai/artifact/FkigadC1sSEQZBndyCjRsq) |
| [RSVP 0](breakcore-rsvp-0/mv/) | ブレイクコア | ブラウザ描画 | [Artifact](https://claude.ai/artifact/UCjehxCyxS8bLRmmGyqeWo) |
| [five finger discount](hyperflip-five-finger-discount/mv/) | HyperFlip | ブラウザ描画 | [Artifact](https://claude.ai/artifact/QjnbVemtEW12XazHhW8Bnc) |
| [Slack Water](liquid-slack-water/mv/) | リキッドファンク | ブラウザ描画 | [Artifact](https://claude.ai/artifact/ToXo7PopRdAuVjT1FFoTFn) |
| [Faster Than Goodbye](uk-hardcore-faster-than-goodbye/mv/) | UKハードコア | ブラウザ描画 | [Artifact](https://claude.ai/artifact/99jhnF1fyf7FoWPL4jKf2M) |
| [PLEASE HOLD](speed-garage-please-hold/mv/) | スピードガラージ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/JJGKiEQ4bmjuyY5DDoqKc5) |
| [快速特急 車庫行き](speedspeedgarage-kaisoku-tokkyu/mv/) | speedspeedgarage | ブラウザ描画 | [Artifact](https://claude.ai/artifact/992zZVggvPDQXKTq1Z9fgp) |
| [VEILIGHEIDSBRIL](zaag-kick-veiligheidsbril/mv/) | zaag kick | ブラウザ描画 | [Artifact](https://claude.ai/artifact/MYktGktLGFuWVXjGgh7AtN) |
| [MAGNETRON No.5](uptempo-piep-magnetron-no5/mv/) | piep kick | ブラウザ描画 | [Artifact](https://claude.ai/artifact/81iPu8iU8UJwDAJVheTX1p) |
| [444人待ち](hi-tech-444/mv/) | hi-tech | ブラウザ描画 | [Artifact](https://claude.ai/artifact/KVqDsgoqWKh3cH2MgwQ6yx) |
| [あと二歩](jp-ukg-ato-niho/mv/) | 日本版UKガレージ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/5czBNgreg6zXJpN7BGQyAR) |
| [GANJIL GENAP](funkot-ganjil-genap/mv/) | Funkot | ブラウザ描画 | [Artifact](https://claude.ai/artifact/WfG5XfEf68Q7f8hENXgrt2) |
| [Stay on the Line](jersey-club-stay-on-the-line/mv/) | ジャージークラブ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/H2YF7Nx2dxpt5owtrqmBD5) |
| [Ex-Otogibanashi × アイドル](mashup-otogibanashi-idol/mv/) | マッシュアップ | ブラウザ描画 | [Artifact](https://claude.ai/artifact/VmLXfk2bg5g7A9n1avurpS) |

## 動画ファイル

MP4 の完成版は Git LFS に入っている。`git lfs install` を済ませてから clone する。

- [ZÜNDFOLGE 153624](hard-techno-zuendfolge/mv/zuendfolge_mv.mp4)
- [KESSLER](neurofunk-kessler/mv/kessler_mv.mp4)
- [仮歌さん](vocaloid-kariuta-san/mv/kariuta-san-mv.mp4)

「ZÜNDFOLGE 153624」と「KESSLER」の `mv/site/v/` は、この MP4 を再圧縮せずに約 8 MB ずつ分けたもの。公開中のページの動画は容量の上限に合わせて圧縮してある。

## 直す

各曲の `mv/README.md` に、絵のソースと点検方法がある。「ZÜNDFOLGE 153624」の描画プログラムは `hard-techno-zuendfolge/mv/source/`、「KESSLER」は `neurofunk-kessler/mv/source/` にある。

曲のソースとWAVは入っていない。各 README の `../source` や `../src` は、曲の制作フォルダーを指す。`/home/claude` を決め打ちしている点検用スクリプトは、動かす場所に合わせて書き換える。
