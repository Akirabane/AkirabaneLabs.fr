#!/usr/bin/env bash
# Build and deploy Akirabane Labs to /var/www/landing
# Preserves /admin/ (legacy panel owned by root)
set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET=/var/www/landing
ADMIN_BACKUP=/tmp/akb-admin-$$

cd "$PROJECT_DIR"

echo "▲ Building Next.js (static export)…"
npm run build

echo "▲ Backing up admin/ folder…"
sudo -n mv "$TARGET/admin" "$ADMIN_BACKUP"

echo "▲ Clearing $TARGET…"
sudo -n rm -rf "$TARGET"/* "$TARGET"/.[!.]* 2>/dev/null || true

echo "▲ Copying new build…"
cp -r "$PROJECT_DIR/out/." "$TARGET/"

echo "▲ Restoring admin/…"
sudo -n mv "$ADMIN_BACKUP" "$TARGET/admin"

echo "▲ Fixing OG image extension…"
mv "$TARGET/opengraph-image" "$TARGET/opengraph-image.png" 2>/dev/null || true

echo "▲ Cleaning Next.js internal artifacts…"
rm -f "$TARGET/__next."*.txt "$TARGET/index.txt" "$TARGET/_not-found.txt" 2>/dev/null || true

STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://akirabanelabs.fr/)
SIZE=$(curl -s -o /dev/null -w "%{size_download}" https://akirabanelabs.fr/)
echo "✓ Deploy complete — HTTP $STATUS, $SIZE bytes served"
