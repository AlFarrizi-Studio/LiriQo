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
    soda_music: ['Soda Music', 0],
    jiosaavn: ['JioSaavn', 1],
    genius: ['Genius', 2],
    megalobiz: ['Megalobiz', 1],
  };
  for (const [id, [name, tier]] of Object.entries(expected)) {
    assert.equal(PROVIDER_NAMES[id], name);
    assert.equal(PROVIDER_MIN_TIER[id], tier);
    assert.ok(CANONICAL_TEXT_ORDER.includes(id) || CANONICAL_PLAIN_ORDER.includes(id), `${id} must have a canonical order`);
    assert.equal(getTrackAttribution({ provider: id }).source, name);
  }
  for (const retired of ['bugs_music', 'gaana']) {
    assert.equal(PROVIDER_NAMES[retired], undefined);
    assert.equal(PROVIDER_MIN_TIER[retired], undefined);
    assert.ok(!CANONICAL_TEXT_ORDER.includes(retired));
    assert.ok(!CANONICAL_PLAIN_ORDER.includes(retired));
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

test('Soda Music native word timing is parsed with Jagorawi tier', () => {
  const parsed = normalizeProviderTrack({
    provider: 'soda_music',
    nativeWordTiming: true,
    syncLevel: 'word',
    tier: 'Jagorawi',
    timed: [{ id: 0, start: 1000, end: 2500, text: 'Hello world', words: [
      { text: 'Hello ', start: 1000, end: 1600 },
      { text: 'world', start: 1700, end: 2500 },
    ] }],
  });
  assert.equal(parsed.provider, 'soda_music');
  assert.equal(parsed.tier, 'Jagorawi');
  assert.equal(parsed.granularity, 'word');
});

test('JioSaavn, Genius and Megalobiz tracks parse with proper attribution', () => {
  const line = normalizeProviderTrack({ provider: 'jiosaavn', timingOrigin: 'native', timed: [{ id: 0, start: 1000, end: 2000, text: 'Line one' }], plain: 'Line one' });
  assert.equal(line.provider, 'jiosaavn');
  assert.equal(line.tier, 'Cipali');
  assert.equal(getTrackAttribution({ provider: 'jiosaavn' }).source, 'JioSaavn');

  const plain = normalizeProviderTrack({ provider: 'genius', plain: 'Line one\nLine two' });
  assert.equal(plain.provider, 'genius');
  assert.equal(plain.tier, 'Bocimi');
  assert.equal(getTrackAttribution({ provider: 'genius' }).source, 'Genius');

  const megalobiz = normalizeProviderTrack({ provider: 'megalobiz', timingOrigin: 'native', timed: [{ id: 0, start: 1000, end: 2000, text: 'Line one' }] });
  assert.equal(megalobiz.provider, 'megalobiz');
  assert.equal(megalobiz.tier, 'Cipali');
  assert.equal(getTrackAttribution({ provider: 'megalobiz' }).source, 'Megalobiz');
});

