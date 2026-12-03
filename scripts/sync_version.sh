#!/usr/bin/env bash
set -euo pipefail

usage="usage: sync_version.sh [--check] <version>"
mode=sync
if [ "${1:-}" = "--check" ]; then
  mode=check
  shift
fi
version="${1:?$usage}"
file="src/manifest.json"

# Fail only when the field is gone (the manifest format changed); a file already at
# the target version is a successful no-op, so a retried bump still works.
if ! grep -qE '"version": "[0-9][0-9.]*"' "$file"; then
  echo "error: no version field in $file" >&2
  exit 1
fi

if [ "$mode" = check ]; then
  current="$(grep -m1 -oE '"version": "[0-9][0-9.]*"' "$file" | sed -E 's/.*"([0-9.]+)"$/\1/')"
  if [ "$current" != "$version" ]; then
    echo "version mismatch: $file has \"$current\", expected \"$version\"" >&2
    exit 1
  fi
  echo "versions match $version"
  exit 0
fi

sed -i "s|\"version\": \"[0-9][0-9.]*\"|\"version\": \"$version\"|" "$file"
