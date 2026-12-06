#!/usr/bin/env bash
# Статическая демо-версия сайта (без API) в каталог out/, пути переписаны на относительные.
set -euo pipefail
cd "$(dirname "$0")/.."
mv src/app/api /tmp/bp-api-$$ && trap 'mv /tmp/bp-api-$$ src/app/api' EXIT
rm -rf out .next
EXPORT=1 NEXT_PUBLIC_DEMO=1 npm run build
python3 scripts/relativize.py out
