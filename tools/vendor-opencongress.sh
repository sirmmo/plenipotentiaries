#!/bin/sh
# Copies the OpenCongress engine (its src/ and relay/) into vendor/opencongress, from a checkout:
#   sh tools/vendor-opencongress.sh [../opencongress]
# and notes the commit it came from in vendor/opencongress/VERSION.
set -e
cd "$(dirname "$0")/.."
src=${1:-../opencongress}
rm -rf vendor/opencongress
mkdir -p vendor/opencongress
cp -r "$src/src" "$src/relay" vendor/opencongress/
cp "$src/LICENSE" vendor/opencongress/
rev=$(git -C "$src" rev-parse --short HEAD 2>/dev/null || echo unknown)
echo "OpenCongress (https://github.com/sirmmo/opencongress, GPL-3.0-or-later) at $rev" > vendor/opencongress/VERSION
echo "vendored OpenCongress $rev"
