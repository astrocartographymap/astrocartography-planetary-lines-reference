import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { haversineKm, classifyOrb } from './orb-distance.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataset = JSON.parse(
  fs.readFileSync(path.join(root, 'data/planetary-lines.json'), 'utf8')
);

export { haversineKm, classifyOrb };
export const ANGLES = dataset.angles;
export const PLANETARY_LINES = dataset.bodies;

/**
 * Look up an astrocartography planetary line theme by body id/name and angle (AC/DC/MC/IC).
 */
export function getLineTheme(bodyQuery, angle) {
  const q = String(bodyQuery || '').trim().toLowerCase();
  const ang = String(angle || '').trim().toUpperCase();
  const body = PLANETARY_LINES.find(
    (b) => b.id === q || b.name.toLowerCase() === q
  );
  if (!body || !body.themes[ang]) return null;
  return {
    bodyId: body.id,
    bodyName: body.name,
    angle: ang,
    theme: body.themes[ang],
  };
}

/**
 * Evaluate proximity to a list of planetary line sample points:
 * lines: Array<{ body: string, angle: 'AC'|'DC'|'MC'|'IC', lat: number, lon: number }>
 */
export function evaluateProximity(targetLat, targetLon, lines = [], maxKm = 750) {
  return lines
    .map((item) => {
      const distanceKm = haversineKm(targetLat, targetLon, item.lat, item.lon);
      const orb = classifyOrb(distanceKm);
      const info = getLineTheme(item.body, item.angle);
      return {
        body: info?.bodyName ?? item.body,
        angle: String(item.angle || '').toUpperCase(),
        distanceKm: Number(distanceKm.toFixed(1)),
        orb,
        theme: info?.theme ?? null,
      };
    })
    .filter((entry) => entry.distanceKm <= maxKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
