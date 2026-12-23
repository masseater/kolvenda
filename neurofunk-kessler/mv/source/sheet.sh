#!/bin/bash
D=$1; O=$2; C=${3:-6}; N=${4:-42}; TW=${5:-320}
rm -rf $O; mkdir -p $O/l; i=0
for f in $D/*.jpg; do i=$((i+1)); ln -s $(realpath $f) $O/l/$(printf %05d $i).jpg; done
ls $D/*.jpg | xargs -n1 basename | sed 's/.jpg//' > $O/names
ffmpeg -v error -y -start_number 1 -i $O/l/%05d.jpg -vf "scale=$TW:-2,drawtext=text='%{eif\:n+1\:d}':fontsize=16:fontcolor=yellow:x=6:y=4:box=1:boxcolor=black@0.6,tile=${C}x$((N/C))" $O/s%02d.png
