#!/bin/sh
# Build build/commend.vpk
set -e
cd "$(dirname "$0")/.."
MODLOCK=${MODLOCK:-/workspace/qol-extract/tools/modlock}
sh tools/assemble.sh
MODLOCK_NO_UPDATE_CHECK=1 "$MODLOCK" panorama compile build/pak -o build/commend.vpk --addon commend
sha256sum build/commend.vpk
ls -l build/commend.vpk
