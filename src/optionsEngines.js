// Search-engine list view: rendering, add/delete/reorder, import from the browser, and
// icon refresh. Mutates `state.engines` and schedules saves through markDirty().

/** @type {Map<string, (source: string | null | undefined) => void>} */
let iconSetters = new Map();

// Last fetched engine icon map, reused across re-renders so add/delete/reorder do not
// re-query the background. Refreshed on initial load and by the Refresh icons button.
/** @type {Record<string, string>} */
let engineIcons = {};

/**
 * @param {Engine} engine
 * @returns {{ fragment: DocumentFragment, setIcon: (source: string | null | undefined) => void }}
 */
function createRow(engine) {
  const fragment = /** @type {DocumentFragment} */ (elements.rowTemplate.content.cloneNode(true));
  const row = /** @type {HTMLElement} */ (fragment.querySelector('.engine-row'));
  row.dataset.rowId = engine.id;

  const enabled = /** @type {HTMLInputElement} */ (fragment.querySelector('.engine-enabled'));
  const syncDisabled = () => row.classList.toggle('is-disabled', !enabled.checked);
  enabled.checked = engine.enabled !== false;
  enabled.addEventListener('change', () => {
    engine.enabled = enabled.checked;
    syncDisabled();
    markDirty(STORAGE_KEYS.engines);
  });
  syncDisabled();

  const icon = createFaviconTileIcon(engine, 'engine');
  /** @type {Element} */ (fragment.querySelector('.engine-icon')).replaceWith(icon.element);

  const name = /** @type {HTMLInputElement} */ (fragment.querySelector('.engine-name'));
  name.value = engine.name;
  name.addEventListener('input', () => {
    engine.name = name.value;
    markDirty(STORAGE_KEYS.engines);
  });

  const template = /** @type {HTMLInputElement} */ (fragment.querySelector('.engine-template'));
  template.value = engine.template;
  engineStrategy(engine).applyTemplateField(template, engine);
  template.addEventListener('input', () => {
    engine.template = template.value;
    markDirty(STORAGE_KEYS.engines);
  });

  const iconUrl = /** @type {HTMLInputElement} */ (fragment.querySelector('.engine-icon-url'));
  iconUrl.value = engine.icon || '';
  iconUrl.addEventListener('input', () => {
    engine.icon = iconUrl.value.trim();
    markDirty(STORAGE_KEYS.engines);
  });

  /** @type {HTMLElement} */ (fragment.querySelector('.move-up')).addEventListener('click', () =>
    moveEngine(engine.id, -1),
  );
  /** @type {HTMLElement} */ (fragment.querySelector('.move-down')).addEventListener('click', () =>
    moveEngine(engine.id, 1),
  );
  /** @type {HTMLElement} */ (fragment.querySelector('.delete')).addEventListener('click', () =>
    deleteEngine(engine.id),
  );

  return { fragment, setIcon: icon.setSource };
}

extendEngineSource(ENGINE_SOURCE.browser, {
  applyTemplateField: (field) => {
    field.disabled = true;
    field.dataset.i18nPlaceholder = 'templatePlaceholderBrowser';
    field.placeholder = msg('templatePlaceholderBrowser');
  },
});

async function loadEngineIcons() {
  try {
    engineIcons = await sendMessageOrEmpty({ type: 'resolveIcons' });
  } catch {
    engineIcons = {};
  }
  applyEngineIcons(iconSetters, state.engines, engineIcons);
}

// Clears the background icon cache and re-fetches. Used after host access is granted so
// icons attempted without permission (recorded as unavailable) are retried.
async function refreshEngineIcons() {
  const icons = await sendMessageOrEmpty({ type: 'refreshIcons' });
  engineIcons = icons;
  applyEngineIcons(iconSetters, state.engines, icons);
}

function renderEngines() {
  elements.list.replaceChildren();
  iconSetters = new Map();
  state.engines.forEach((engine) => {
    const { fragment, setIcon } = createRow(engine);
    elements.list.appendChild(fragment);
    iconSetters.set(engine.id, setIcon);
  });
  applyEngineIcons(iconSetters, state.engines, engineIcons);
}

/**
 * Rows are addressed by engine id, not by position: while one row plays its exit animation
 * the state and the list disagree for a moment.
 * @param {string} engineId
 * @returns {HTMLElement | undefined}
 */
function engineRow(engineId) {
  return /** @type {HTMLElement | undefined} */ (
    Array.from(elements.list.children).find((node) => /** @type {HTMLElement} */ (node).dataset.rowId === engineId)
  );
}

/**
 * @param {string} engineId
 * @param {number} offset
 */
function moveEngine(engineId, offset) {
  const index = state.engines.findIndex((engine) => engine.id === engineId);
  const target = index + offset;
  if (index === -1 || target < 0 || target >= state.engines.length) return;
  const first = captureRowPositions(elements.list);
  const [engine] = state.engines.splice(index, 1);
  state.engines.splice(target, 0, engine);
  renderEngines();
  playRowReorder(elements.list, first);
  markDirty(STORAGE_KEYS.engines);
}

/**
 * @param {string} engineId
 */
function removeEngine(engineId) {
  const index = state.engines.findIndex((engine) => engine.id === engineId);
  if (index === -1) return;
  state.engines.splice(index, 1);
  renderEngines();
  markDirty(STORAGE_KEYS.engines);
}

/**
 * @param {string} engineId
 */
function deleteEngine(engineId) {
  const index = state.engines.findIndex((engine) => engine.id === engineId);
  if (index === -1) return;
  const row = engineRow(engineId);
  if (!row || globalThis.__contextPopTheme?.prefersReducedMotion()) {
    removeEngine(engineId);
    return;
  }

  const first = captureRowPositions(elements.list);
  const rowRemoveMs = globalThis.__contextPopTheme?.DURATIONS.rowRemoveMs ?? 0;

  // Remove from state and schedule the save now; the row only plays the exit afterwards, so
  // closing the page mid-animation no longer loses the deletion.
  state.engines.splice(index, 1);
  markDirty(STORAGE_KEYS.engines);
  row.classList.add('row-removing');
  afterAnimation(row, rowRemoveMs, 'row-remove').then(() => {
    renderEngines();
    playRowReorder(elements.list, first);
  });
}

function addEngine() {
  state.engines.push(
    normalizeEngine({ id: generateId(), name: '', source: ENGINE_SOURCE.template, template: '', icon: '' }),
  );
  renderEngines();
  markDirty(STORAGE_KEYS.engines);
}

function restoreDefaults() {
  state.engines = defaultEngineList();
  renderEngines();
  markDirty(STORAGE_KEYS.engines);
  setStatus({ key: 'statusDefaultsRestored' });
}

async function importBrowserEngines() {
  if (typeof api.search?.get !== 'function') return;

  /** @type {any[]} */
  let installed = [];
  try {
    installed = await api.search.get();
  } catch (error) {
    setStatus({ key: 'statusImportFailed', args: errorMessage(error) }, true);
    return;
  }

  const existing = new Set(
    state.engines.map((engine) => engine.browserEngineName).filter((name) => typeof name === 'string'),
  );
  let added = 0;
  for (const item of installed) {
    if (!item?.name || existing.has(item.name)) continue;
    state.engines.push(
      normalizeEngine({
        id: generateId(),
        name: item.name,
        source: ENGINE_SOURCE.browser,
        browserEngineName: item.name,
        icon: item.favIconUrl || '',
      }),
    );
    existing.add(item.name);
    added += 1;
  }

  renderEngines();
  markDirty(STORAGE_KEYS.engines);
  setStatus({ key: 'statusBrowserImported', args: String(added) });
}

async function handleRefreshIcons() {
  if (state.dirty) {
    setStatus({ key: 'statusSaveFirst' }, true);
    return;
  }
  elements.refreshIcons.disabled = true;
  elements.refreshIcons.classList.add('is-loading');
  try {
    const granted = await requestHostAccess();
    if (!granted) {
      setStatus({ key: 'statusIconAccessDenied' }, true);
      return;
    }

    await refreshEngineIcons();
    setStatus({ key: 'statusIconsRefreshed' });
    clearStatusSoon();
  } catch (error) {
    setStatus({ key: 'statusRefreshFailed', args: errorMessage(error) }, true);
  } finally {
    elements.refreshIcons.disabled = false;
    elements.refreshIcons.classList.remove('is-loading');
  }
}
