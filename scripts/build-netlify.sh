#!/usr/bin/env sh
set -eu

# Publish only the actual website, not project notes, backups, or QA data.
rm -rf dist
mkdir -p dist
cp index.html styles.css script.js localization.js photos.json dist/
cp -R assets js dist/