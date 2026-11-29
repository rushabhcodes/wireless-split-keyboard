#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [ ! -d references/sofle/.git ]; then
  git clone --depth 1 https://github.com/db-ok/SofleChocWireless.git references/sofle
fi
git -C references/sofle fetch --depth 1 origin aae7cc0ac5ca563dab8222320ae8749ed1911e56
git -C references/sofle checkout --detach aae7cc0ac5ca563dab8222320ae8749ed1911e56
python3 scripts/extract_geometry.py
