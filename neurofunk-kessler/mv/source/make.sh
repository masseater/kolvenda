#!/bin/bash
set -e
cd "$(dirname "$0")"
MUSIC=$1
FRAMES=${2:-frames}
CALM="silhouette,foil,cells,nozzle,approach,title far,title near,title still,title breaks,title side,wing glance,before,pair before,stillness,stillness b,sunrise,flats,train,train low,train c,train d,stage comes,stage face,flick a,flick d,last piece"
for f in "$MUSIC"/stems/*.flac; do
  o=song/stems/$(basename "$f" .flac).wav
  [ -f "$o" ] || ffmpeg -v error -i "$f" -c:a pcm_f32le "$o"
done
cargo build --release
B=target/release/film
$B . song "$FRAMES" 1920 12 1 "$CALM"
$B . song "$FRAMES" 1920 8 1
ffmpeg -v error -y -i "$MUSIC/kessler.wav" -c:a pcm_s24le audio.wav
fdkaac -b 320000 -w 20000 -o audio.m4a audio.wav
$B . song "$FRAMES" reel audio.m4a kessler_mv.mp4 ${CRF:-24}
$B . song tally.json tally
