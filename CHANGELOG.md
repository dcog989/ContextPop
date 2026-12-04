# Changelog

Version history of notable project changes, using [conventional commits](https://www.conventionalcommits.org/):

- - -
## v0.10.3 - 2026-12-04
#### Bug Fixes
- (**build**) make the version sync idempotent - (43a5836) - dcog989
- (**privacy**) name the translate provider - (a8b4607) - dcog989
- (**release**) drop the broken manual dispatch trigger - (e6f6c56) - dcog989
- (**taplo**) match excludes in nested directories - (b45ccac) - dcog989
#### Documentation
- (**readme**) match the dev commands to the justfile - (80f12c0) - dcog989
#### Tests
- cover the untested save and retry guards - (4f7d890) - dcog989
#### Build system
- (**deps**) bump taiki-e/install-action - (b1098d2) - dependabot[bot]
#### Continuous Integration
- (**release**) check the tag against the manifest - (4e46713) - dcog989
- (**release**) verify the tag matches the project version - (b7bc706) - dcog989
- disable setup-go module cache - (b60cb6f) - dcog989
- pin the tool versions used in workflows - (06d07d7) - dcog989
#### Refactoring
- (**build**) drop the duplicate format check - (2fd201e) - dcog989
#### Miscellaneous Chores
- (**assets**) remove the unreferenced screenshots - (d1573f3) - dcog989
- (**biome**) check the ambient declarations - (dd40923) - dcog989
- (**cog**) add the cog.toml header - (2b3d103) - dcog989
- (**cog**) adopt the minimal cog.toml format - (791f300) - dcog989
- sync formatter setup from scaffold - (ef36d70) - dcog989
- sync .gitignore from scaffold - (83c438d) - dcog989

- - -

## v0.10.2 - 2026-11-30
#### Bug Fixes
- (**actions**) fall back to the default when a template is cleared - (86282dc) - dcog989
- (**build**) move web-ext lint out of check and call just from hooks - (c72f478) - dcog989
- (**icons**) retry throttled fetches and drop stale requests - (988879a) - dcog989
- (**opener**) cut long selections without splitting surrogate pairs - (0768e2c) - dcog989
- (**options**) persist a deleted engine before its row animates - (d57074f) - dcog989
- (**url**) accept .md and .sh hosts - (6bc15dd) - dcog989
#### Continuous Integration
- align workflows, hooks and justfile with the scaffold convention - (70445c8) - dcog989
#### Miscellaneous Chores
- (**build**) call just from the git hooks - (708c97f) - dcog989
- (**build**) call just from the git hooks - (15a410d) - dcog989
- (**build**) close the remaining raw-command gaps - (11cebca) - dcog989
- (**build**) wrap the remaining dev scripts in just - (24487a8) - dcog989
- (**build**) add a justfile for the dev and CI commands - (a60c3e3) - dcog989
- (**manifest**) require Firefox 143 - (6d284c8) - dcog989
- (**release**) use the built-in changelog template - (dfa3680) - dcog989
- use latest biome schema URL, refine docs - (6201776) - dcog989
- sync with scaffold - (12cc2af) - dcog989
#### Style
- format the icon and options changes - (aab07f0) - dcog989

- - -

## v0.10.1 - 2026-11-15

#### Bug Fixes

- (9488e7a) pin Biome to the version used locally - dcog989

- - -

## v0.10.0 - 2026-11-15

#### Features

- (085c87f) request unlimitedStorage for the icon cache - dcog989

#### Bug Fixes

- (0673ca0) close the popup when content moves under it - dcog989

- (329fba5) stop buffering oversized icon responses - dcog989

- (02f983d) stop saving until the stored state has loaded - dcog989

- (9a6d8b0) harden config import and settings normalization - dcog989

- (5ed6b33) make the Wiktionary lookup case-insensitive - dcog989

#### Performance Improvements

- (b50376f) read the icon cache in one storage call - dcog989

#### Refactoring

- (46d0762) drop the unused isUsable strategy hook - dcog989

- (7edcec6) drop unused menu selection state and token export - dcog989

- - -

## v0.9.2 - 2026-10-13

#### Bug Fixes

- (59b1046) show a message when the settings page fails to load - dcog989

- (164ba3f) bound the monochrome-SVG memo by total characters, not entry count - dcog989

- (f1215d5) drop in-flight fetches when clearing the icon cache - dcog989

- (7f9630b) stop losing edits made during an in-flight save - dcog989

#### Performance Improvements

- (9dd4e77) parse page markup once per engine during icon resolution - dcog989

#### Refactoring

- (fc43b6d) unexport the file-local focusTile helper - dcog989

- (ed90858) inline the one-caller settings sync helpers - dcog989

- (0cc2a13) merge the duplicate action label and tooltip helpers - dcog989

- (1673851) share one template-problem-to-message mapping - dcog989

- (fc19078) drop unused getEngines and getSettings handlers - dcog989

- - -

## v0.9.1 - 2026-10-05

#### Bug Fixes

- (65c4382) read selection text from ranges, not Selection.toString() - dcog989

- (32a4f2f) mount popup inside modal dialog so actions stay clickable - dcog989

- (7e5e329) resolve Google Maps and Scholar favicons for imported engines - dcog989

- - -

## v0.9.0 - 2026-10-04

#### Features

- (80c1e9c) use monospace font for input fields - dcog989

- (77c0798) add copy page info action - dcog989

- (1790fc3) relabel "Show engine names" to "Show action + engine labels" - dcog989

#### Bug Fixes

- (0fb6097) show imported browser engines in the popup - dcog989

- (adaec28) remove focus outline on popup; use mid-grey dark border - dcog989

- (7413974) build settings controls lazily to avoid TDZ on elements - dcog989

- (279c57e) prefer custom engine icon over site favicon - dcog989

- (08f6eb5) resolve menuLayout and optionsSettings tsc errors + format - dcog989

- (e0bb5d0) restore message-type inference in messaging helpers - dcog989

- (9f455f1) repair message helper inference and open-method guard - dcog989

- (c0bf61e) make menu icon lookup cache-only with background warm-up - dcog989

- (7783752) serialize rich copy in an inert document with absolute URLs - dcog989

- (63474a2) truncate menu labels/tooltips and cap search query length - dcog989

- (bd934ae) require www or a scheme for file-extension-like TLDs - dcog989

- (1c862af) focus the menu container so Space/Enter no longer fire the first tile - dcog989

- (7d08547) preserve selection on scroll and blur; ignore nested scroll containers - dcog989

- (f74a0cc) serialize every selected range for rich copy - dcog989

- (be39d2c) render popup in the top layer via the popover API - dcog989

- (1d3fce2) open new windows in the sender's incognito context - dcog989

- (54973b1) keep text context for link selections and require full-range anchor - dcog989

- (ddc355b) allow new selection while menu is open - dcog989

#### Performance Improvements

- (59c5230) persist only the changed storage key on autosave - dcog989

- (890e04b) memoize monochrome-SVG detection per data URL - dcog989

- (e36209e) downscale raster favicons to 64px before caching - dcog989

- (a38ec79) cache the engine icon map per frame - dcog989

- (311dbff) hydrate config from storage on first selection - dcog989

#### Refactoring

- (9d484f9) extract URL logic from util.js into url.js - dcog989

- (67b1390) group openMenu options and menu state into groups - dcog989

- (0aebe8b) inject a callbacks object and move dispatch to content - dcog989

- (aba1f00) centralize engine.source branching into a per-source strategy - dcog989

- (8f03a74) return {key, args} from validation and render in view - dcog989

- (3258984) extract opener.js from background entry - dcog989

- (1f39f35) extract clipboard handlers into clipboard.js - dcog989

- (9ee65ba) parse favicon <link> tags with DOMParser - dcog989

- (17617bd) drop dead array branch in normalizeBuiltinActions - dcog989

- (63cbcf7) drop redundant storage seeding - dcog989

- (b973b9c) drop capability guards Firefox 140 guarantees - dcog989

- (5ea420e) drop getKeys availability fallback - dcog989

- (f9e7291) drop generateId crypto fallback - dcog989

- (5a5f6e3) consolidate HTTP URL checks on isHttpUrl - dcog989

- (c2ba15b) extract actionMessageKey for action label keys - dcog989

- (9cf2d75) drive settings controls from one descriptor table - dcog989

- (1259bee) extract enabledTiles helper for enabled tile queries - dcog989

- (b94ff07) centralize template validation in templateProblem - dcog989

- (7779387) add shared clamp/clampInt and consolidate call sites - dcog989

- (c979e45) add pickEnum/defineEnum helpers for enum normalization - dcog989

- (d084beb) extract shared afterAnimation helper - dcog989

- (fc299bc) extract shared fetchWithTimeout helper - dcog989

- (d4574a5) harden editable detection, viewport clamp, engine seeding, and reference dispatch - dcog989

- (a3cd2f7) move runtime messaging helpers into messages module - dcog989

- (8c1e035) extract ACTION_ICONS into dedicated actionIcons module - dcog989

- (61b3f8b) centralize setting enum values in storage.js - dcog989

- (b3cd1e9) share sendMessage empty-payload fallback helper - dcog989

- - -

## v0.8.1 - 2026-10-02

#### Bug Fixes

- (c8520ac) fall back to letter tile when a masked svg icon fails - dcog989

- (1bd8a9d) keep word actions enabled for single-word link selections - dcog989

- (ecab296) validate trigger, openMethod, and theme enums on load - dcog989

- (6a6adbd) resolve engine delete by id to avoid stale-index race - dcog989

#### Performance Improvements

- (ca2d1fd) serialize rich selection only when copying - dcog989

#### Refactoring

- (b013a59) remove all Chrome support, Firefox-only - dcog989

- (53e80dc) remove unused menuState.contexts field - dcog989

- (f2ebf52) source animation durations from theme tokens - dcog989

- - -

## v0.8.0 - 2026-09-24

#### Features

- (6ebdae1) recognize scheme-less URLs in selected text - dcog989

- - -

## v0.7.4 - 2026-09-22

#### Bug Fixes

- (a3b23eb) make clipboard action→handler mapping explicit and fail loudly - dcog989

#### Refactoring

- (530aea3) collapse duplicate favicon wrappers into createFaviconTileIcon - dcog989

- (dc509af) derive animation fallback timings from shared DURATIONS tokens - dcog989

- - -

## v0.7.3 - 2026-09-18

#### Bug Fixes

- (3850401) require Firefox for Android 142 for data_collection_permissions - dcog989

- - -

## v0.7.2 - 2026-09-18

#### Bug Fixes

- (9e0b994) stop capability filter from pruning saved engines - dcog989

- (5d31923) close orphaned background tab when browser search fails - dcog989

#### Refactoring

- (e4e313e) type the WebExtension platform boundary - dcog989

- (d923d51) move host-access grant out of the storage layer - dcog989

- (6935992) clamp columns directly instead of rebuilding settings - dcog989

- (3bda3f1) derive favicon fallback letter inside createFaviconIcon - dcog989

- (2429e80) centralize sendMessage envelope handling in util - dcog989

- - -

## v0.7.1 - 2026-09-16

- - -

## v0.7.0 - 2026-09-16

#### Features

- (c5f979f) add host-access grant to the onboarding callout - dcog989

- (9d86542) add favicon to options - dcog989

#### Bug Fixes

- (f20ed84) re-fetch engine icons after granting site access - dcog989

- (0a73f3b) normalize state in place when saving - dcog989

- (781176a) evict the animating host before opening a new menu - dcog989

- (474c5d5) surface action failures instead of swallowing them - dcog989

- (3cd0e1d) only arm mouseup suppression on left click - dcog989

- (49e196b) reseed default engines on non-array storage - dcog989

- (0e58a8f) clamp columns only in normalizeSettings - dcog989

#### Performance Improvements

- (867a4b4) cache engine icons across list re-renders - dcog989

- (42c6b4e) stop re-normalizing settings in builtinActionList - dcog989

#### Refactoring

- (e696fc9) keep background messaging out of the DOM renderer - dcog989

- (ade07f7) drive dispatch and labels from action metadata - dcog989

- (647485c) split action catalog and utils into modules - dcog989

- (ace0ccb) drop unreachable matchesContext fallback - dcog989

- (1970fbb) narrow published module surfaces - dcog989

- (75985be) drop unused linkText from the selection pipeline - dcog989

- (77d4988) add templateHasSearchTerms predicate - dcog989

- (e582743) centralize the reduced-motion check - dcog989

- (e6ed007) share one HTTP URL scheme check - dcog989

- (531e304) drop unused openOptions message type - dcog989

- - -

## v0.6.3 - 2026-09-13

- - -

## v0.6.2 - 2026-09-13

#### Bug Fixes

- (6ab56c9) make action click handler synchronous to restore one-click options - dcog989

- - -

## v0.6.1 - 2026-09-13

#### Bug Fixes

- (1d9a1bb) open options before permission check and revert host-access refactor - dcog989

- - -

## v0.6.0 - 2026-09-13

#### Features

- (6f8d8ef) add first-run onboarding callout - dcog989

#### Bug Fixes

- (b8c08d7) sync host-access disclosure and dedupe permission helper - dcog989

#### Refactoring

- (1832d64) add BuiltinAction typedef and fix shadowed binding - dcog989

- (57e9c95) type the background/content message protocol - dcog989

- - -

## v0.5.0 - 2026-09-13

#### Features

- (1b79de3) fade popup chrome and tiles with popup opacity - dcog989

- (9829b8e) add per-engine enable/disable checkbox - dcog989

- (2036449) add restore-defaults button to actions - dcog989

- (9bf9f04) add popup opacity slider - dcog989

- (5d3fdf3) add optional expand/shrink popup animation - dcog989

#### Bug Fixes

- (a851866) require all-site host access for content scripts - dcog989

- (5233a5c) make hovered tile background opaque - dcog989

- (3143ef2) fade accent border with popup opacity - dcog989

#### Refactoring

- (88bf224) share HTTP URL validation and template checks - dcog989

- (0bfd7c6) split popup logic into stateless menu modules - dcog989

- (7d5b029) split options controller into single-concern modules - dcog989

- (e99894a) split favicon logic into single-concern modules - dcog989

- (9f11638) change export name from 'context-pop' to 'contextpop' - dcog989

- - -

## v0.4.1 - 2026-09-12

#### Bug Fixes

- (f820734) stop flashing the icon-access warning on every save - dcog989

- - -

## v0.4.0 - 2026-09-12

#### Features

- (3cba297) show extension version next to the repo link - dcog989

#### Bug Fixes

- (eb12da9) open browser-engine results in a background tab via tabId - dcog989

- (e91faed) request full host access on save for icons and site access - dcog989

- - -

## v0.3.1 - 2026-09-12

#### Bug Fixes

- (e8a7b7d) run event page on startup so first action click registers - dcog989

- (d698599) honor background-tab open method for browser-native engines - dcog989

#### Refactoring

- (81fec2a) replace manual regex.exec loops with matchAll - dcog989

- - -

## v0.3.0 - 2026-09-12

#### Features

- (d4497a9) rename Behavior section to Preferences - dcog989

- (3c0b4ef) add option to use accent color for popup border - dcog989

#### Bug Fixes

- (ecc648a) clear selection by close reason, preserving it on Escape - dcog989

- - -

## v0.2.0 - 2026-09-12

#### Features

- (5644fd1) add Hindi locale - dcog989

- (ae1e357) add Spanish, German, and French locales - dcog989

- (d27d985) add Translate and Copy link address - dcog989

- (5794e48) unify app logo with accent badge - dcog989

- (6982f86) add popup position setting with pointer-anchored mode - dcog989

- (cadf78a) show action icons in action settings - dcog989

- (3ceb4da) replace PowerThesaurus with Cambridge Thesaurus - dcog989

- (87dfdfe) replace Google/Bing defaults with Startpage and OpenStreetMap - dcog989

- (460dd6b) replace icon size with scalable popup size presets - dcog989

- (d330b92) show spinner while refreshing engine icons - dcog989

- (2bdfeef) learn engine hosts from searches and theme monochrome SVGs - dcog989

- (ec00e40) resolve hosts for browser-imported engines - dcog989

- (05b47ac) default define to Wiktionary and thesaurus to Power Thesaurus - dcog989

- (ee7c4aa) fetch high-res icons for browser-imported engines - dcog989

- (bde87c3) quote the parsed word in define/thesaurus tooltips - dcog989

- (88f4c88) flow action and engine tiles together in one grid - dcog989

- (fed0f7d) use galaxy icon as accent-colored app logo - dcog989

- (9746d50) animate engine deletion - dcog989

- (d649a21) add manual refresh for cached engine icons - dcog989

- (33ec1b7) animate row reordering on move up/down - dcog989

- (3123597) add icon size setting and increase default icon size - dcog989

- (0bb9785) disable non-applicable action icons instead of hiding them - dcog989

- (6f5d018) always open search results in tabs; drop engine result-view option - dcog989

- (fcca530) show favicons for engine rows - dcog989

- (594773b) remove browser default search action - dcog989

- (b2aa812) save automatically when settings change - dcog989

- (13c6d8c) add built-in actions, context filtering, and browser engine import - dcog989

- (c4f9715) add full-config backup and repository link to options - dcog989

#### Bug Fixes

- (3fdaf94) add SVG namespace so icons render in Firefox - dcog989

- (2f23466) set Android min version and avoid dynamic innerHTML - dcog989

- (8c08514) offer the copy actions for link selections - dcog989

- (e9dd54d) detect the link when a selection straddles the anchor boundary - dcog989

- (fe9af8b) validate built-in action provider templates on save - dcog989

- (fd58688) preserve a deliberately empty engine list - dcog989

- (9e24bfd) replace DeepL with Google Translate, remove legacy code - dcog989

- (2b52517) restore spacing below Backup heading - dcog989

- (1d05bf3) show "Standard" popup size label - dcog989

- (65cb358) persist repeated action and engine edits - dcog989

- (7a436da) use real defaults when settings fail to load - dcog989

- (30ec93b) ignore browser-source engines where named search is unsupported - dcog989

- (3a732e0) guard clipboard fallback against missing document.body - dcog989

- (66806b0) restore arrow-key navigation in closed shadow root - dcog989

- (db1589b) resolve biome errors and descending-specificity warnings - dcog989

- (6444361) resolve imported engines from their site on refresh - dcog989

- (e627020) pass the query to browser.search.search - dcog989

- (6ec4358) restore context chip labels - dcog989

- (7790b45) migrate stored Merriam-Webster defaults to new providers - dcog989

- (34040a8) read the web app manifest for high-res icons - dcog989

- (a157f9a) don't open the menu on a plain image click - dcog989

- (357350a) make header sticky and unstick the footer - dcog989

- (8efe3fa) read declared high-resolution favicons and cache persistently - dcog989

- (4fa9ebd) drop quotes around word in define/thesaurus labels - dcog989

- (8b18e34) respect hidden state of provider template field - dcog989

- (a4df63a) remove default focus outline on initially focused tile - dcog989

- (f6fd0fa) only highlight focused tile during keyboard navigation - dcog989

#### Performance Improvements

- (b5398ad) list cache keys without reading cached values - dcog989

- (1b689cf) avoid config reload on icon cache writes - dcog989

#### Refactoring

- (4f50753) default to alphabetical built-in action order - dcog989

- (5b863cc) drop legacy iconSize-to-popupSize migration + size label 'standard' - dcog989

- (924732a) split tile appenders and drop listActions wrapper - dcog989

- (2632b93) drop unused builtin action metadata - dcog989

- (e7d4030) drop duplicate contextMatches fallback - dcog989

- (33b8124) derive permission origins from engineIconSource - dcog989

- (696f733) share capitalize helper - dcog989

- (1fc36e7) extract shared applyEngineIcons helper - dcog989

- (d622dff) drop dead clipboard permission gate - dcog989

- (3d86c11) var not const - dcog989

- (c3ae8e5) drop background-tab link action and defer to open method - dcog989

- (a13bb2a) move refresh icons + remove hint text - dcog989

- (2e117bb) fix engine icons to the engine's own site - dcog989

- (b13af45) replace from-browser badge with template placeholder hint - dcog989

- (ecf13bd) remove per-engine context filtering and chips - dcog989

- (9cf441f) extract favicon logic into icons.js and drop host-learning - dcog989

- (63c491c) restore the engine name→host map - dcog989

- (b4a0579) learn imported-engine hosts from searches only - dcog989

- (b9a92ae) learn engine hosts only, probe unresolved engines on refresh - dcog989

- (e7d5f53) whenever - dcog989

- (1ddbef1) always hide group headers - dcog989

- (8302b4a) remove per-engine import/export - dcog989

- (3bc8e25) use explicit width and height for popup window creation - dcog989

- (29d4e76) refine description - dcog989

- (5ca7a93) tokenize font family in theme.js - dcog989

- (297fd54) centralize design tokens in theme.js - dcog989

- - -

Changelog generated by [cocogitto](https://github.com/cocogitto/cocogitto).
