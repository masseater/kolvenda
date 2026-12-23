cd "$(dirname "$0")"
D=dist/full
N=149
mkdir -p $D
rm -rf $D/*.lock $D/*.part.mp4 $D/finished
left() { [ "$(ls $D | grep -cE '^[0-9]{4}\.mp4$')" -lt $N ]; }
work() {
  while left; do
    W=$1 K=10 MALLOC_MMAP_THRESHOLD_=131072 node --expose-gc render.cjs video $D 0 17766 60 120 >> $D/w$1.txt 2>&1
    for l in $D/*.lock; do [ -f $l/$1 ] && rm -rf $l; done
    sleep 5
  done
}
for i in 1 2 3 4; do work $i & done
wait
touch $D/finished
