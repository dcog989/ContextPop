#!/usr/bin/env bash
set -euo pipefail

version="${1:?usage: sync_version.sh <version>}"
file="src/manifest.json"

# Fail only when the field is gone (the manifest format changed); a file already at
# the target version is a successful no-op, so a retried bump still works.
if ! grep -qE '"version": "[0-9][0-9.]*"' "$file"; then
  echo "error: no version field in $file" >&2
  exit 1
fi

sed -i "s|\"version\": \"[0-9][0-9.]*\"|\"version\": \"$version\"|" "$file"
