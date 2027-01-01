#!/bin/bash
# mixad.sh <A|B|C> <seconds>: narration over music, music lowered while the voice speaks
set -e
n=$1; d=$2
ffmpeg -v error -y -i vo$n.mp3 -i mu$n.mp3 -filter_complex "[0:a]adelay=150:all=1,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,aresample=48000,apad=whole_dur=$d,asplit=3[v][k][v2];
[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-19:TP=-3,aresample=48000,atrim=0:$d,afade=t=out:st=$(echo "$d-1.1"|bc):d=1.1[m];[m][k]sidechaincompress=threshold=0.02:ratio=4:attack=50:release=400,asplit[md][m2];
[v][md]amix=inputs=2:normalize=0,alimiter=limit=0.75:level=disabled,atrim=0:$d[o]" -map "[o]" mix$n.wav -map "[v2]" v$n.wav -map "[m2]" m$n.wav
