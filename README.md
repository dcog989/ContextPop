# ContextPop

Firefox extension that launches a customizable popup on text selection for instant search, copy to clipboard, dictionary, thesaurus, and links.

Install: [Firefox ContextPop](https://addons.mozilla.org/en-US/firefox/addon/contextpop/).

![screenshot 1, popup](assets/screen-1.webp)

![screenshot 2, options](assets/screen-2.webp)

## Features

- Popup tile grid on text selection, keyboard navigable
- Built-in actions: copy (rich or plain), copy link address, copy page info, open link, dictionary, thesaurus, and translate
- Search engines, configurable to display either before or after Actions
- Context-aware actions: copy, copy link address, copy page info, open link, dictionary, thesaurus, and translate apply to the selections they suit
- Manage engines (name, template, optional icon)
- Import installed Firefox search engines
- Engine icons fetched from each engine's own site (or a custom icon URL / Base64)
- Open results in a new tab, background tab, current tab, or new window; dictionary/thesaurus/translate open a popup window
- Configurable trigger: popup on selection or while holding Alt, Ctrl/Cmd, or Shift
- Customize popup: columns, size, position, opacity, animation, accent border, and engine-name labels
- Theme: light, dark, or system
- Export/import settings as JSON
- First-run orientation callout on the options page
- English, Spanish, German, French, and Hindi locales

## Permissions and privacy

- `storage` — engines, actions, and preferences, kept on-device.
- `unlimitedStorage` — the icon cache is not capped at the default storage quota.
- `search` — enumerate and search the browser's installed engines (the import button is hidden where the API is unavailable).
- `clipboardWrite` — copy actions.
- Host access to all sites — needed to show the menu wherever you select text and to fetch engine icons. It is granted at install, but users can revoke it. When it is missing, grant it from the onboarding callout or "Refresh icons" in settings. Revoke per-site in the browser's extension settings.

Remote icons are fetched, preferring high-resolution variants, and cached on-device without cookies or a referrer. See [PRIVACY.md](PRIVACY.md).

---

## Technical

### Development

No install and no build. Dev tooling is `just`, `node`, `biome`, `typos`, `lefthook`, `cog`, `actionlint` and `zizmor`; `just doctor` lists any that are missing.

```sh
lefthook install               # enable git hooks once per clone

just check                     # lint, format check, conventions, tests, workflow lint
just lint                      # typos and biome
just format                    # apply biome fixes
just test                      # unit tests for shared/pure logic
just validate                  # web-ext manifest and API lint (downloads web-ext)
just release                   # version + changelog; syncs the manifest version
```

CI (`.github/workflows/ci.yml`) runs `just check-release`, `just validate` and `just package` in one job and `just workflows` in another, on push and pull requests. Pushing a `v*` tag triggers `.github/workflows/release.yml`, which packages the extension and publishes a GitHub Release with the matching `CHANGELOG.md` section.

### Package

```sh
just package                   # build a zip archive for the store
```

Outputs `dist/contextpop-firefox.zip`. The script uses `zip` when available and falls back to Python's `zipfile`.

### Install (temporary / unpacked)

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select `src/manifest.json`.

## License

[GNU General Public License v3.0](LICENSE)
