// Places and land mask shared by the Home globe and the Journey map.
import { feature } from 'topojson-client';
import land from 'world-atlas/land-110m.json';

export const HOME = { name: 'Rasipuram', lat: 11.46, lon: 78.18 };
// dx/dy nudge labels (px) so the close neighbours in South and South-East Asia do not overlap.
export const PLACES = [
  { name: 'India', lat: 28.61, lon: 77.21, dx: 0, dy: -18 },
  { name: 'Sri Lanka', lat: 6.93, lon: 79.85, dx: -14, dy: 34 },
  { name: 'Singapore', lat: 1.35, lon: 103.82, dx: 30, dy: 26 },
  { name: 'Malaysia', lat: 3.14, lon: 101.69, dx: 40, dy: -8 },
  { name: 'Qatar', lat: 25.29, lon: 51.53, dx: -26, dy: -12 },
  { name: 'Germany', lat: 52.52, lon: 13.4, dx: 0, dy: -18 },
  { name: 'Canada', lat: 45.42, lon: -75.7, dx: 0, dy: -18, farSide: true },
];

/** Paint the land polygons to an offscreen map and return a "is this land?" test. */
export function landTest() {
  const W = 1024, H = 512;
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const geo = feature(land, land.objects.land);
  for (const f of geo.features ?? [geo]) {
    const { type, coordinates } = f.geometry;
    for (const polygon of type === 'Polygon' ? [coordinates] : coordinates) {
      ctx.beginPath();
      for (const ring of polygon) {
        ring.forEach(([lon, lat], i) => ctx[i ? 'lineTo' : 'moveTo'](((lon + 180) / 360) * W, ((90 - lat) / 180) * H));
        ctx.closePath();
      }
      ctx.fill('evenodd');
    }
  }
  const px = ctx.getImageData(0, 0, W, H).data;
  return (lat, lon) => {
    const x = Math.min(W - 1, Math.floor(((lon + 180) / 360) * W));
    const y = Math.min(H - 1, Math.floor(((90 - lat) / 180) * H));
    return px[(y * W + x) * 4 + 3] > 100;
  };
}
