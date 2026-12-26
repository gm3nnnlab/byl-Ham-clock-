#!/bin/sh
# Puts the iPhone web app into <site>/app, with the same repeater catalog as the Android app.
set -eu
site=${1:?usage: tools/web_site.sh <site folder>}
mkdir -p "$site/app"
cp web/* "$site/app/"
cp app/src/main/assets/catalog.json "$site/app/catalog.json"
touch "$site/.nojekyll"
