#!/bin/sh
# Build build/zipline-boost.vpk
set -e
cd "$(dirname "$0")/.."
MODLOCK=${MODLOCK:-/workspace/qol-extract/tools/modlock}
sh tools/assemble.sh
MODLOCK_NO_UPDATE_CHECK=1 "$MODLOCK" panorama compile build/pak -o build/zipline-boost.vpk --addon zipline-boost
node test/vpk_localize.js build/zipline-boost.vpk
sha256sum build/zipline-boost.vpk
ls -l build/zipline-boost.vpk
