# Verify the extension: lint and tests.
default: check

# Lint and tests (manifest validation is separate: it downloads web-ext).
check: lint test

# Biome lint over the extension sources.
lint:
    biome ci .

# Rewrite formatting.
format:
    biome check --write .

# Unit tests.
test:
    node --test test/*.test.js

# web-ext manifest and API lint (downloads web-ext on a cold cache).
validate:
    npx --yes web-ext@10.6.0 lint --source-dir src --output text

# Firefox zip into dist/.
package:
    ./scripts/package.sh

# Biome over a file list, as the pre-commit hook passes it.
format-staged *files:
    biome check --write --no-errors-on-unmatched --files-ignore-unknown=true {{files}}

# Bump the version from conventional commits and tag it.
release:
    cog bump --auto

# Verify a commit message file, as the commit-msg hook passes it.
commit-check file *args:
    cog verify --file {{file}} {{args}}
