#!/usr/bin/env bash
# Publish this folder as https://agens-blog.github.io (run after the agens-blog org exists).
set -euo pipefail
cd "$(dirname "$0")"
OWNER=agens-blog
REPO=$OWNER.github.io
[ -d .git ] || { git init -q -b main; }
git add -A && git commit -qm "Initial empty page" || true
gh repo create "$OWNER/$REPO" --public --source=. --remote=origin --push
gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null || true
echo "Pages: https://$REPO (may take ~1 minute)"
