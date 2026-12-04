#!/bin/zsh
# Imports the pictures Ressac's site-shots e2e made (apps/firefox/dist/site-shots/<lang>/) into public/assets/img/:
# <shot>-<lang>-<aura>.jpg, and agent-<lang>-<aura>.mp4 (+ -poster.jpg, its last frame) from frames-<aura>/, sped up to ~20 s.
# Usage: scripts/import-shots.sh ~/Documents/projet-perso/Ressac-site-shots/apps/firefox/dist/site-shots
set -euo pipefail
src=${1:?path to dist/site-shots}
out=${0:A:h:h}/public/assets/img
for dir in $src/(en|fr)(N/); do
  lang=${dir:t}
  for png in $dir/(your-way|day-one)-$lang-*.png(N); do
    sips -s format jpeg -s formatOptions 82 $png --out $out/${${png:t}:r}.jpg >/dev/null
    print "${${png:t}:r}.jpg"
  done
  for frames in $dir/frames-*(N/); do
    aura=${${frames:t}#frames-}
    count=$(ls $frames/*.png | wc -l)
    name=agent-$lang-$aura
    ffmpeg -loglevel error -y -framerate $(( count / 20.0 )) -pattern_type glob -i "$frames/*.png" \
      -vf "scale=1440:900:flags=lanczos,fps=24" -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an $out/$name.mp4
    sips -s format jpeg -s formatOptions 82 $(ls $frames/*.png | tail -1) --out $out/$name-poster.jpg >/dev/null
    print "$name.mp4 ($count frames)"
  done
done
