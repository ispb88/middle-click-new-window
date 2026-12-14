#!/bin/sh
# Pack this extension with key.pem and install it system-wide for Google Chrome on Linux.
# Run again after changing the code (bump "version" in manifest.json first). Needs sudo.
set -eu
cd "$(dirname "$0")"
[ -f key.pem ] || openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out key.pem
NAME=middle-click-new-window
VER=$(python3 -c 'import json; print(json.load(open("manifest.json"))["version"])')
ID=$(openssl rsa -in key.pem -pubout -outform DER 2>/dev/null | sha256sum | head -c32 | tr 0-9a-f a-p)
TMP=$(mktemp -d)
mkdir "$TMP/$NAME"
cp manifest.json background.js content.js "$TMP/$NAME/"
google-chrome-stable --user-data-dir="$TMP/profile" --pack-extension="$TMP/$NAME" --pack-extension-key="$PWD/key.pem" >/dev/null 2>&1 || true
[ -f "$TMP/$NAME.crx" ] || { echo "Packing failed" >&2; exit 1; }
sudo install -Dm644 "$TMP/$NAME.crx" "/usr/local/share/$NAME/$NAME.crx"
printf '{\n  "external_crx": "/usr/local/share/%s/%s.crx",\n  "external_version": "%s"\n}\n' "$NAME" "$NAME" "$VER" \
  | sudo install -Dm644 /dev/stdin "/usr/share/google-chrome/extensions/$ID.json"
rm -rf "$TMP"
echo "Installed $NAME $VER (ID $ID). Restart Chrome to pick it up."
