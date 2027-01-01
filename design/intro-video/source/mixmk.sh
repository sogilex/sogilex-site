#!/bin/bash
# lays the narration (vo2.mp3) over the music, lowering the music while she speaks
set -e
ffmpeg -v error -y -i vo2.mp3 -i musicmk.wav -filter_complex "[0:a]atempo=1.05,adelay=150:all=1,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,aresample=48000,apad=whole_dur=20.4,asplit[v][k];
[1:a]aresample=48000,volume=-9dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=60:release=450[md];
[v][md]amix=inputs=2:normalize=0,alimiter=limit=0.75:level=disabled,atrim=0:20.4[o]" -map "[o]" mixmk.wav
