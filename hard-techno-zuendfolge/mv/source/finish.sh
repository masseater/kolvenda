cd "$(dirname "$0")"
D=dist/full
until [ -f $D/finished ]; do sleep 10; done
rm -f $D/list.txt
for i in $(seq -f %04g 0 148); do echo "file '$PWD/$D/$i.mp4'" >> $D/list.txt; done
mkdir -p dist/web
ffmpeg -loglevel error -y -i ../../zuendfolge.wav -t 296.1 -c:a pcm_s24le dist/web/a.wav
fdkaac -b 320000 -w 20000 -o dist/web/a.m4a dist/web/a.wav
nice ffmpeg -loglevel error -y -f concat -safe 0 -i $D/list.txt -i dist/web/a.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -crf ${1:-23} -maxrate 16M -bufsize 32M -pix_fmt yuv420p -g 120 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -movflags +faststart -t 296.1 dist/zuendfolge_mv.mp4
ls -la dist/zuendfolge_mv.mp4
node verify.cjs dist/zuendfolge_mv.mp4 ../../zuendfolge.wav
node flash.cjs dist/zuendfolge_mv.mp4 60
