# Agent Directives

## Project Specifics

- Name: ContextPop
- Description: Browser extension that launches a customizable popup when text is selected, providing instant access to search engines, copy to clipboard, dictionary / thesaurus lookup, etc.. Firefox, Manifest V3.
- Tech: Vanilla JavaScript, HTML, CSS. WebExtensions APIs only. No build step and no runtime dependencies; dev tooling uses system Biome, Lefthook, and Cocogitto binaries.

### Environment

- fish is the shell: user-facing commands must be fish-compatible.
- `bun` for JS/TS; `yay` (not paru) for AUR packages.
- `sudo` needs a password: give the exact command for the user to run.

### Key Files

- `src/background.js` — stateless event page entry; message routing and lifecycle listeners.
- `src/opener.js` — background-only; normalizes queries and opens tabs/windows/searches (template engines, browser search, reference popups, links).
- `src/url.js` — URL recognition and construction: `KNOWN_TLDS`/`BARE_URL_PATTERN`/`AMBIGUOUS_TLDS`, `isHttpUrl`, `looksLikeUrl`/`normalizeHttpUrl` (scheme-less selections like `donkeys.org`, `fishing.net/trout`, defaulting to `https://`), and `buildSearchUrl` (`{searchTerms}` substitution).
- `src/util.js` — shared string/id/number helpers (`generateId`, `errorMessage`, `capitalize`, `clamp`, `clampInt`, `pickEnum`, `defineEnum`) plus search-template validation (`templateProblem` -> `TEMPLATE_PROBLEM` codes `ok`/`missingTerms`/`scheme`, used by the background and options).
- `src/actions.js` — built-in action catalog; a def's `kind` (`clipboard`/`reference`/`link`) drives menu dispatch and its `usesText`/`tooltipKey` drive labels. Adding an action that reuses an existing kind and behavior is just a def plus its locale strings (menu switches stay untouched); a genuinely new behavior also needs its handler (e.g. a new clipboard operation in `src/clipboard.js`).
- `src/engineSource.js` — per-source engine strategy registry (`ENGINE_SOURCE_STRATEGIES`) covering `normalize` plus, when the owning context loads, `open` (background), `iconSource` (background), and `validate`/`applyTemplateField` (options). Call sites dispatch via `engineStrategy(engine)` instead of branching on `engine.source`; `extendEngineSource` attaches context-owned behavior.
- `src/permissions.js` — optional host-access grant; options-page only, loaded after `storage.js` for the shared `api`.
- `src/options.html` / `src/options*.js` — options page; `options.js` is the entry and the remaining modules load in a fixed order from the HTML. The background opens this page on install.
- `src/manifest.json` — Firefox MV3 manifest.
- `src/_locales/<lang>/messages.json` — UI strings (en, es, de, fr, hi), used via `__MSG_*__` / `api.i18n`.
- `jsconfig.json` / `globals.d.ts` — editor-only `checkJs` config and hand-written ambient types (the WebExtension `browser` surface, IIFE-published globals, shared domain typedefs). Biome's type-aware checks do not read them.

### Workflow

- Install: none. Dev tooling expects the system `biome`, `lefthook`, and `cog` binaries.
- Dev: reload the unpacked extension after edits.
- Test: manual, load unpacked (see README); plus `just test` for the pure/shared logic (zero-dep harness in `test/`).
- Check everything: `just check` (biome, tests); `just validate` runs web-ext lint (downloads web-ext), and `just package` builds the zip.
- Lint/format: `just lint`, or `just format` to fix. Biome is the only static check.
- Type-check: `biome check` too, via `linter.domains.types: all` plus the type-aware nursery rules enabled in `biome.json` (inference-based, no `tsc`). `jsconfig.json` (`checkJs`) and `globals.d.ts` exist for editor errors only, since Biome ignores them.
- Disabled type-aware rules: `useStrictBooleanExpressions`, `noUnsafeReturn`, `noUnnecessaryConditions` (false positives on JSDoc-typed JS; `Map#get` and optional-object fields are inferred as `any`/`always-truthy`).
- CI: `.github/workflows/ci.yml` runs `just check`, `just validate` and `just package` on push/PR.
- Release: pushing a `v*` tag (from `cog bump`) triggers `.github/workflows/release.yml`, which packages the extension and publishes a GitHub Release using the matching `CHANGELOG.md` section.
- Git hooks: run `lefthook install` once per clone; `lefthook.yml` formats/lints staged files and runs `cog verify` on commit messages.
- Version/changelog: `cog bump --auto`; `cog.toml` calls `scripts/sync_version.sh` so the manifest version stays in sync.
- Build: none for the extension. `scripts/package.sh` produces `dist/contextpop-firefox.zip`.

### Tools

- File tools (glob, grep, read, write, edit, shell) are called directly, never as `tools.*` inside `execute`, which exposes only `browser.*`, `opencode.*` and `search()` results.

### Patterns

- Add feature: extend `src/background.js` message handling and `src/menu.js` UI, then persist via `src/storage.js`.
- Storage: all state lives in `browser.storage.local`; background and options share the helpers in `src/storage.js`.
- Content scripts share one isolated world per frame. `url.js`, `util.js`, `actions.js`, `storage.js`, `engineSource.js`, `defaultEngines.js`, and the icon modules (`icons.js`, `iconSource.js`, `iconParse.js`, `iconFetch.js`, `iconCache.js`, `iconSvg.js`, `iconRender.js`) are deliberately unwrapped and declare top-level `var`/`function`, so their bare-name globals are shared with siblings — do not wrap them in an IIFE. `theme.js`, the menu modules (`menuStyles.js`, `menuI18n.js`, `menuLayout.js`, `menuTiles.js`, `menu.js`), `clipboard.js`, and `content.js` are IIFEs: `theme.js` publishes `globalThis.__contextPopTheme`, the menu modules publish `globalThis.__contextPopMenu*`, `menu.js` publishes `globalThis.__contextPopMenu`, `clipboard.js` publishes `globalThis.__contextPopClipboard`, and `content.js` consumes them.
- Because those sibling scripts reference each other's bare globals across files, `noUnusedVariables` is disabled for them, plus `permissions.js` and the `options*.js` modules, by the `biome.json` `overrides` entry. Add a shared-global file to that list (or it will false-positive), but leave it enabled for IIFE/entry files.
- Icon modules load per context: the background imports source/parse/cache/fetch + `icons.js`; content scripts and the options page load `iconSvg.js` + `iconRender.js` instead. Keep the `background.scripts` and `content_scripts.js` lists in sync when adding a module.
- Background: Firefox loads the manifest `background.scripts` list before `background.js` runs.
- Design tokens (accent, font family) and animation durations live only in `src/theme.js`; stylesheets consume `var(--accent)` / `var(--font-family)` / `var(--*-ms)` and each context applies the tokens (`theme.applyTokens`). Never hard-code a token value in CSS or JS.

### File System Access

- Allowed: project root and below, plus `/tmp/*`.
- Read-only: `.env*`, `.git/`, `.docs/`, `/etc`, `~/.config`, `~/.local`, `~/Pictures/Screenshots/`.
- Everything else needs permission.
- Confirm before: adding or removing dependencies, anything outside the project root, deleting files, any destructive change.

### Verification

- Do not run test, lint, format or type-check commands unless the user asks; when they do, use the stage recipe (`just test`, `just lint`, `just format`), never the tool underneath.

---

## General Guidelines

### Code Changes

Apply these to code; answer other questions normally.

- Smallest complete change: reuse an existing helper the way the code does; else the stdlib or platform; else an installed dependency; else one line; else the minimum new code. No dependency for a few lines.
- Know the blast radius before editing: what it breaks for users (data it would destroy or expose, callers that stop working), and every caller, test, fixture, config and export it touches. Then finish it.
- Keep the codebase's structure: its layers, interfaces and conventions; improve incrementally, no rewrites; split files over 400 lines that mix concerns.
- When sizes tie, pick the option correct on edge cases; a one-liner that needs decoding is not short.
- For non-trivial work, propose the approach and confirm first, architectural changes included.
- No speculative options, flags, wrappers or "for later" code. Deletion beats addition: if the feature need not exist, say so in one line.
- Bug fix: root cause once in the shared code; moved or merged code keeps its validation and error handling.
- Never cut: input validation at trust boundaries, error handling that prevents data loss, security, accessibility, calibration the hardware needs, anything the user asked for.
- Named constants, no magic numbers; explicit types where the language has them; explicit error types, no suppressed exceptions.
- Comment only the non-obvious why; a known limit gets `shortcut: <the limit>, <when to upgrade>`.
- Docs: update existing ones when a public interface changes; create none unless asked.
- No git mutations (commit, push, reset, rebase, amend) unless instructed.
- KDE HIG; APCA over WCAG; international spelling.

### Testing

- Test only logic worth guarding. No tests for trivial changes or what the environment cannot verify (UI layout, click mapping).
- Risky logic (branching, loops, parsers, money, security, permissions) gets one small test or an assert-based self-check.

### Commits

- Print a conventional commit message in a fenced block on completion. Body only when the why is not obvious. Never hard-wrap.

### Style

- One idea per sentence and line. Answer first; at most two lines of support.
- Instructions: numbered, one action each, no recap.
- Essential facts only. A question ends with a one-sentence `TL;DR:`.
- No preamble, restating, hedging, disclaimers, self-reference, closing offers, alternatives, or footers.
- State a risk only with a concrete failure mode and trigger.
- Ask when requirements are ambiguous.
