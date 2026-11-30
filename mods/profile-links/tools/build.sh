#!/bin/sh
# Build build/profile-links.vpk
set -e
cd "$(dirname "$0")/.."
MODLOCK=${MODLOCK:-/workspace/qol-extract/tools/modlock}
sh tools/assemble.sh
MODLOCK_NO_UPDATE_CHECK=1 "$MODLOCK" panorama compile build/pak -o build/profile-links.vpk --addon profile-links
sha256sum build/profile-links.vpk
ls -l build/profile-links.vpk
