#!/bin/bash
set -e
cd "$(dirname "$0")"
FRAMES=${1:-frames}
rm -rf site
mkdir -p site/v
GRAIN=0.45 PRESET=veryfast PEAK=300M ${FILM:-target/release/film} . ${SONG:-song} "$FRAMES" reel audio.m4a soft.mp4 12
X="-c:v libx264 -preset slow -tune film -b:v 10300k -maxrate 18M -bufsize 36M -aq-mode 3 -g 60 -level 4.0 -pix_fmt yuv420p -passlogfile pass -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv"
ffmpeg -v error -y -i soft.mp4 -an $X -pass 1 -f null /dev/null
ffmpeg -v error -y -i soft.mp4 -an $X -pass 2 web.mp4
ffmpeg -v error -y -i web.mp4 -ignore_editlist 1 -i audio.m4a -map 0:v -map 1:a -c copy -bsf:a "noise=drop='lt(n\,2)',setts=ts=TS-2048" -use_editlist 0 -movflags +frag_keyframe+empty_moov+default_base_moof+negative_cts_offsets frag.mp4
node web/chunk.cjs frag.mp4 site/v 8000000 0.066666667
ffmpeg -v error -y -i web/cover.jpg -q:v 3 site/cover.jpg
node web/page.cjs site tally.json
