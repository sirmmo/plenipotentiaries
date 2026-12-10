#!/bin/sh
# Assembles a build of Plenipotentiaries into a folder (for the site, Wavedash and itch.io alike):
#   sh tools/assemble.sh <folder>
# the page, its code, the engine (vendor/opencongress/src), the scenarios, the fonts and icons, and the
# achievements (their list and the openachievements library). The service worker is not copied: the
# site adds it (Pages workflow); the platforms do without. No tests, tools, store art, the relay or
# docs but the licence and DATA.md.
set -e
cd "$(dirname "$0")/.."
out=${1:?usage: sh tools/assemble.sh <folder>}
mkdir -p "$out/vendor/openachievements" "$out/vendor/opencongress"
cp -r index.html style.css manifest.webmanifest achievements.json openrouter-callback.html icons js game fonts "$out/"
cp LICENSE DATA.md "$out/"
cp -r vendor/opencongress/src vendor/opencongress/LICENSE vendor/opencongress/VERSION "$out/vendor/opencongress/"
cp vendor/openachievements/openachievements.js vendor/openachievements/openachievements.wasm vendor/openachievements/LICENSE-MIT.txt vendor/openachievements/VERSION "$out/vendor/openachievements/"
