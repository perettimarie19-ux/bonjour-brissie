#!/bin/sh
# Build the site and publish dist/ to the gh-pages branch (GitHub Pages).
set -e
cd "$(dirname "$0")"
npm run build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="Marie Peretti" -c user.email="279508796+perettimarie19-ux@users.noreply.github.com" commit -q -m "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -q -f https://github.com/perettimarie19-ux/bonjour-brissie.git gh-pages
rm -rf .git
echo "Live at https://perettimarie19-ux.github.io/bonjour-brissie/"
