#!/bin/bash
# lays the narration (vo.mp3) over the music, lowering the music while she speaks
set -e
c(){ echo "[0:a]atrim=$1:$2,asetpts=PTS-STARTPTS,atempo=1.06,afade=t=in:d=0.02,adelay=$3:all=1[$4];"; }
ffmpeg -v error -y -i vo.mp3 -i musicvo.wav -filter_complex "$(c 0.06 2.45 200 a)$(c 2.50 5.20 4290 b)$(c 5.30 7.55 6950 c)$(c 7.72 11.65 8950 d)$(c 11.76 15.88 12500 e)
[a][b][c][d][e]amix=inputs=5:normalize=0:duration=longest,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,aresample=48000,apad=whole_dur=16.8,asplit=3[v][k][v2];
[1:a]aresample=48000,volume=-9dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=60:release=450,asplit[md][m2];
[v][md]amix=inputs=2:normalize=0,alimiter=limit=0.75:level=disabled,atrim=0:16.8[o]" -map "[o]" mixvo.wav -map "[v2]" v.wav -map "[m2]" m.wav
