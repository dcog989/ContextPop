# Verify the extension: lint, tests and manifest validation.
default: check

check: lint test validate

# Biome lint over the extension sources.
lint:
    biome ci .

# Rewrite formatting.
format:
    biome check --write .

# Unit tests.
test:
    node --test test/*.test.js

# web-ext manifest and API lint.
validate:
    npx --yes web-ext@10.6.0 lint --source-dir src --output text

# Firefox zip into dist/.
package:
    ./scripts/package.sh

# Bump the version from conventional commits and tag it.
release:
    cog bump --auto

# Verify a commit message file, as the commit-msg hook passes it.
commit-check file *args:
    cog verify --file {{file}} {{args}}
