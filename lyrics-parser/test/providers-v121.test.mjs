import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PROVIDER_MIN_TIER, PROVIDER_NAMES, CANONICAL_TEXT_ORDER, CANONICAL_PLAIN_ORDER } from '../src/registry.js';
import { getTrackAttribution, normalizeProviderTrack } from '../src/provider-formats.js';

test('new v1.6.0 providers are registered with names and minimum sync tiers', () => {
  const expected = {
    spotify: ['Spotify', 1],
    deezer: ['Deezer', 0],
    joox: ['JOOX', 1],
    tidal: ['TIDAL', 1],
    bugs_music: ['Bugs Music', 1],
    gaana: ['Gaana', 2],
  };
  for (const [id, [name, tier]] of Object.entries(expected)) {
    assert.equal(PROVIDER_NAMES[id], name);
    assert.equal(PROVIDER_MIN_TIER[id], tier);
    assert.ok(CANONICAL_TEXT_ORDER.includes(id) || CANONICAL_PLAIN_ORDER.includes(id), `${id} must have a canonical order`);
    assert.equal(getTrackAttribution({ provider: id }).source, name);
  }
});

test('Deezer normalized word timing is parsed with native Jagorawi tier', () => {
  const parsed = normalizeProviderTrack({
    provider: 'deezer',
    nativeWordTiming: true,
    syncLevel: 'word',
    tier: 'Jagorawi',
    timed: [{ id: 0, start: 1000, end: 2500, text: 'Hello world', words: [
      { text: 'Hello ', start: 1000, end: 1600 },
      { text: 'world', start: 1700, end: 2500 },
    ] }],
  });
  assert.equal(parsed.provider, 'deezer');
  assert.equal(parsed.tier, 'Jagorawi');
  assert.equal(parsed.granularity, 'word');
});

test('Gaana standard plain tracks remain parseable', () => {
  const parsed = normalizeProviderTrack({ provider: 'gaana', plain: 'Line one\nLine two' });
  assert.equal(parsed.provider, 'gaana');
  assert.equal(parsed.tier, 'Bocimi');
});

