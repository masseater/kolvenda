cd "$(dirname "$0")/.."
i=0
for r in 0-12 12-24 24-36 36-48 48-60 60-72 72-84 84-96 96-108 108-112; do
  timeout 100 node build/sheet.cjs ../all-$i.jpg "$r/4" 400 8 || echo "FAIL $r"
  i=$((i+1))
done
