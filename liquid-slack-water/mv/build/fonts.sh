cd "$(dirname "$0")"; X=../x; O=../site/fonts; mkdir -p $O
JP="潮が変わるっ月のように曲だけこの端末では使えないため映像を描けませんでしたしてください押開直音出す潮止まり水深と干出の高さはメートル出船町見橋わすれ瀬親島子島帰灯台待ち洲沖ノ瀬再生停止読込中全画面戻る消音もう一度始めから 0123456789:/%"
pyftsubset $X/expo-google-fonts-zen-antique-0.4.2/package/400Regular/ZenAntique_400Regular.ttf --text="$JP" --flavor=woff2 --output-file=$O/zen.woff2
pyftsubset $X/expo-google-fonts-kaisei-tokumin-0.4.2/package/800ExtraBold/KaiseiTokumin_800ExtraBold.ttf --text="潮が変わるっ月のように" --flavor=woff2 --output-file=$O/kai.woff2
pyftsubset $X/expo-google-fonts-libre-bodoni-0.4.2/package/500Medium_Italic/LibreBodoni_500Medium_Italic.ttf --unicodes=U+20-7E --flavor=woff2 --output-file=$O/bod.woff2
ls -la $O
