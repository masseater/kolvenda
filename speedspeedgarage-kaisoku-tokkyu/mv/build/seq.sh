cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g)
out=$1;w=$2;h=$3;c=$4;s=$5;shift 5
timeout 110 node build/shot.cjs $out $w $h $c $s "$@"
