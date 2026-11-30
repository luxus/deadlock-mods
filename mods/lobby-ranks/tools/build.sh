#!/bin/sh
# Build build/lobby-ranks.vpk and the optional entry-hook VPK.
set -e
cd "$(dirname "$0")/.."
MODLOCK=${MODLOCK:-/workspace/qol-extract/tools/modlock}
sh tools/assemble.sh
MODLOCK_NO_UPDATE_CHECK=1 "$MODLOCK" panorama compile build/pak -o build/lobby-ranks.vpk --addon lobby-ranks
MODLOCK_NO_UPDATE_CHECK=1 "$MODLOCK" panorama compile build/pak-hook -o build/lobby-ranks-entry-hook.vpk --addon lobby-ranks-entry-hook
sha256sum build/lobby-ranks.vpk build/lobby-ranks-entry-hook.vpk
ls -l build/lobby-ranks.vpk build/lobby-ranks-entry-hook.vpk
