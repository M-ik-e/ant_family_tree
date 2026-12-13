#!/bin/bash
# Runs on the server as the deploy user. The archive is already at /tmp/antonovrod.tar.gz.
# Replaces only the antonovrod site files. The other site stays on its own port and domain.
set -euo pipefail

WEB="$HOME/www/antonovrod"
STAGE="$HOME/www/antonovrod-stage"
ARCHIVE="/tmp/antonovrod.tar.gz"

rm -rf "$STAGE"
mkdir -p "$STAGE" "$WEB"
tar -xzf "$ARCHIVE" -C "$STAGE"
rm -f "$ARCHIVE"

if [[ ! -f "$STAGE/index.html" || ! -f "$STAGE/script.js" || ! -f "$STAGE/style.css" ]]; then
  echo "The archive is missing site files" >&2
  exit 1
fi
if ! grep -q "Родословная" "$STAGE/index.html"; then
  echo "index.html is not the family tree page" >&2
  exit 1
fi

find "$WEB" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
shopt -s dotglob nullglob
mv "$STAGE"/* "$WEB"/
rmdir "$STAGE" 2>/dev/null || rm -rf "$STAGE"

if [[ -x "$HOME/.local/bin/antonovrod-ctl" ]]; then
  "$HOME/.local/bin/antonovrod-ctl" start
fi

if ! curl -fsS --max-time 5 http://127.0.0.1:3850/ | grep -q "Родословная"; then
  echo "antonovrod did not serve the new build on port 3850" >&2
  exit 1
fi

echo "antonovrod updated"
