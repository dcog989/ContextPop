const test = require('node:test');
const assert = require('node:assert/strict');
const { loadScripts } = require('./helpers/loadScripts');

// iconFetch is network code, but the status classification is a pure rule: a miss that is
// worth retrying must never reach the cache as a permanent one.
const FILES = ['url.js', 'iconFetch.js'];

/**
 * @param {number} status
 * @returns {any}
 */
function loadWithStatus(status) {
  const fakeFetch = async () => new Response('', { status });
  return loadScripts(FILES, { fetch: fakeFetch, AbortController });
}

test('a rate-limited icon fetch is retryable, not a cached miss', async () => {
  const { fetchImage } = loadWithStatus(429);
  const result = structuredClone(await fetchImage('https://example.com/favicon.ico'));
  assert.deepEqual(result, { dataUrl: null, definitive: false });
});

test('a 404 icon fetch is a definitive miss', async () => {
  const { fetchImage } = loadWithStatus(404);
  const result = structuredClone(await fetchImage('https://example.com/favicon.ico'));
  assert.deepEqual(result, { dataUrl: null, definitive: true });
});

test('a throttled markup fetch is retryable, not a definitive miss', async () => {
  const { fetchMarkup } = loadWithStatus(503);
  const result = structuredClone(await fetchMarkup('https://example.com/'));
  assert.deepEqual(result, { markup: null, baseUrl: 'https://example.com/', definitive: false });
});

test('a 404 markup fetch is a definitive miss', async () => {
  const { fetchMarkup } = loadWithStatus(404);
  const result = structuredClone(await fetchMarkup('https://example.com/'));
  assert.deepEqual(result, { markup: null, baseUrl: 'https://example.com/', definitive: true });
});
