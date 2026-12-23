set -e
cd "$(dirname "$0")"
mkdir -p dist/web dist/site/v
X="-c:v libx264 -preset slow -b:v 6250k -maxrate 12M -bufsize 24M -aq-mode 3 -pix_fmt yuv420p -g 120 -passlogfile dist/web/pass -color_primaries bt709 -color_trc bt709 -colorspace bt709"
I="-loglevel error -y -f concat -safe 0 -i dist/full/list.txt -t 296.1"
ffmpeg $I $X -pass 1 -an -f null /dev/null
ffmpeg $I $X -pass 2 -an dist/web/v.mp4
ffmpeg -loglevel error -y -i ../../zuendfolge.wav -t 296.1 -c:a pcm_s24le dist/web/a.wav
fdkaac -b 320000 -w 20000 -o dist/web/a.m4a dist/web/a.wav
ffmpeg -loglevel error -y -i dist/web/v.mp4 -ignore_editlist 1 -i dist/web/a.m4a -map 0:v -map 1:a -c copy -bsf:a "noise=drop='lt(n\,2)',setts=ts=TS-2048" -use_editlist 0 -movflags +frag_keyframe+empty_moov+default_base_moof+negative_cts_offsets dist/web/frag.mp4
rm -f dist/site/v/*
node chunk.cjs dist/web/frag.mp4 dist/site/v 8000000
node page.cjs
cp cover.png dist/site/
