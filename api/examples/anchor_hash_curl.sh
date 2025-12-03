#!/usr/bin/env bash
set -euo pipefail

API_BASE="${API_BASE:-https://api-traceandanchor.com/api}"
ACCESS_TOKEN="${ACCESS_TOKEN:?export ACCESS_TOKEN first}"

curl -X POST "$API_BASE/artworks/anchor-hash/" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "hash": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
    "filename": "hello.txt",
    "metadata": {"notes": "Doc sample from public repo"}
  }' | jq
