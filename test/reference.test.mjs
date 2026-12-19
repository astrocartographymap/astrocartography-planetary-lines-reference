import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANGLES,
  PLANETARY_LINES,
  haversineKm,
  classifyOrb,
  getLineTheme,
  evaluateProximity,
} from '../src/index.js';

test('dataset includes 4 angular axes and 12 astrological bodies', () => {
  assert.deepEqual(ANGLES, ['AC', 'DC', 'MC', 'IC']);
  assert.equal(PLANETARY_LINES.length, 12);
});

test('haversineKm and classifyOrb compute accurate distance and orb tiers', () => {
  const km = haversineKm(40.7128, -74.006, 40.7128, -73.0);
  assert.ok(km > 80 && km < 90);
  assert.equal(classifyOrb(km), 'strong');
  assert.equal(classifyOrb(250), 'moderate');
  assert.equal(classifyOrb(500), 'subtle');
  assert.equal(classifyOrb(900), 'outside');
});

test('getLineTheme and evaluateProximity resolve ranked line themes', () => {
  const venusDc = getLineTheme('venus', 'dc');
  assert.equal(venusDc?.theme, 'romance and harmony');

  const hits = evaluateProximity(35.6762, 139.6503, [
    { body: 'jupiter', angle: 'MC', lat: 35.6762, lon: 140.5 },
    { body: 'saturn', angle: 'IC', lat: 35.6762, lon: 150.0 },
  ]);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].body, 'Jupiter');
  assert.equal(hits[0].orb, 'strong');
});
