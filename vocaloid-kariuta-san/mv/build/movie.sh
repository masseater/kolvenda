#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
wav=$1 out=$2 seg=${3:-$here/../seg} end=${END:-12450} len=${LEN:-240}
mkdir -p "$seg"
seg=$(cd "$seg" && pwd)
CRF=${CRF:-18} node "$here/render.cjs" "$seg" 0 "$end" "${WORKERS:-4}" "$len"
for ((s = 0; s < end; s += len)); do printf "file '%s/%06d.mp4'\n" "$seg" "$s"; done >"$seg/list.txt"
ffmpeg -hide_banner -loglevel error -y -i "$wav" -af "apad=whole_dur=$(awk "BEGIN{print $end/60}")" -c:a pcm_s24le "$seg/audio.wav"
fdkaac -S -b 320000 -w 20000 --gapless-mode 1 -o "$seg/audio.m4a" "$seg/audio.wav"
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$seg/list.txt" -i "$seg/audio.m4a" -map 0:v -map 1:a -c copy -movflags +faststart -video_track_timescale 60000 "$out"
