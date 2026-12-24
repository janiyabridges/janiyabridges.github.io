#!/usr/bin/env bash
# Atur alamat situs sekali saja.
# Contoh user site / domain sendiri : ./scripts/configure.sh https://janiyacraft.com
# Contoh project site               : ./scripts/configure.sh https://fitri.github.io/janiya-craft
set -euo pipefail
[ $# -eq 1 ] || { echo "Pemakaian: $0 https://alamat-situs"; exit 1; }
cd "$(dirname "$0")/.."
URL="${1%/}"
OLD="$(grep -o 'rel="canonical" href="[^"]*"' index.html | sed 's/.*href="//;s/\/*"$//')"
PATH_PART="/$(echo "$URL" | sed -E 's#^https?://[^/]+/?##')"; [ "$PATH_PART" = "/" ] || PATH_PART="$PATH_PART/"
sed -i "s#${OLD}#${URL}#g" index.html tentang.html robots.txt sitemap.xml
sed -i "s#name=\"site-base\" content=\"[^\"]*\"#name=\"site-base\" content=\"${PATH_PART}\"#" index.html tentang.html 404.html
echo "Selesai. Alamat: ${URL}/  | base: ${PATH_PART}"
