#!/usr/bin/env bash
set -euo pipefail
API_URL="${1:-http://localhost:5000/api}"
curl -sf "${API_URL}/public/projects" | head -c 500
echo ""
