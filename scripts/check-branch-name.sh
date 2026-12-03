#!/usr/bin/env bash
# Valida o nome da branch: <tipo>/<CHAVE>-<n>-<descricao> (ver README)
set -euo pipefail

BRANCH="${GITHUB_HEAD_REF:-$(git rev-parse --abbrev-ref HEAD)}"
KEY='CCLI-[0-9]+'
DESC='[a-z0-9]+(-[a-z0-9]+)*'
VER='(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)'
PATTERN="^(main|(feat|fix|refactor|perf|test)/${KEY}-${DESC}|(build|docs|chore|ci)/(${KEY}-)?${DESC}|(release|hotfix)/${VER})$"

if ! [[ "$BRANCH" =~ $PATTERN ]]; then
  echo "Nome de branch fora do padrão: $BRANCH"
  echo "Use <tipo>/CCLI-<n>-<descricao>, por exemplo feat/CCLI-262-lixeira-de-documentos"
  exit 1
fi
echo "Nome de branch ok: $BRANCH"
