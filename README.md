# Astrocartography Planetary Lines Reference (AC / DC / MC / IC)

Open-source structured dataset and lightweight JavaScript/JSON reference for **astrocartography (locational astrology)** planetary lines, angular axes, and orb distance thresholds.

- Live Interactive Calculator: [Astrocartography Map](https://astrocartographymap.app/)
- Birth-Chart Relocation Tool: [Astrocartography Calculator](https://astrocartographymap.app/astrocartography-calculator)
- Relationship & Venus/DC Analysis: [Astrocartography Love Lines Guide](https://astrocartographymap.app/astrocartography-love-lines)
- Astronomical Calculation Notes: [Methodology & Ephemeris Reference](https://astrocartographymap.app/method)
- Directory Listing: [AstrocartographyMap on There's An AI For That (TAAFT)](https://theresanaiforthat.com/ai/astrocartographymap/)

## The Four Angular Axes

| Angle | Code | Astronomical Meaning | Typical Relocation Theme |
|---|---|---|---|
| **Midheaven (Medium Coeli)** | `MC` | Planet culminates at the upper meridian | Career, public reputation, leadership, visible achievement |
| **Imum Coeli** | `IC` | Planet crosses the lower meridian | Home, roots, family life, inner stability, real estate |
| **Ascendant (Rising)** | `AC` | Planet rises on the eastern horizon | Identity, vitality, first impressions, fresh starts |
| **Descendant (Setting)** | `DC` | Planet sets on the western horizon | Relationships, partnerships, one-to-one collaborations |

## Standard Distance Orbs

| Distance From Line | Signal Strength | Practical Interpretation |
|---|---|---|
| `0 – 150 km` | Strong | Direct angular prominence in relocation charts |
| `150 – 400 km` | Moderate | Clearly noticeable theme when living or traveling |
| `400 – 750 km` | Subtle | Background influence; stronger when paired with parans |

## Files Included

- `data/planetary-lines.json` — Structured reference table covering Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto, Chiron, and North Node across `AC`, `DC`, `MC`, and `IC`.
- `src/orb-distance.js` — Zero-dependency Haversine distance and orb-strength classifier for matching geographic coordinates to planetary line tracks.

## Quick Usage

```js
import { haversineKm, classifyOrb } from './src/orb-distance.js';

const km = haversineKm(40.7128, -74.006, 40.7128, -73.0);
console.log(km.toFixed(1), classifyOrb(km)); // 84.9, "strong"
```

## License

MIT
