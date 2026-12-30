// Flat dot map that lights up outward from Rasipuram as progress goes from 0 to 1.
import { HOME, PLACES, landTest } from './geo.js';

const WEST = -130, EAST = 150, NORTH = 78, SOUTH = -40;
// Label nudges in px, so close neighbours do not collide.
const NUDGE = {
  India: [0, -14], 'Sri Lanka': [-6, 22], Singapore: [30, 18], Malaysia: [40, -6],
  Qatar: [-26, -8], Germany: [0, -14], Canada: [0, -14],
};
const clamp = (v) => Math.min(1, Math.max(0, v));

export function createMap(canvas, listItems) {
  const ctx = canvas.getContext('2d');
  const isLand = landTest();
  const distanceHome = (lat, lon) => Math.hypot((lon - HOME.lon) * 0.8, lat - HOME.lat);

  const dots = [];
  for (let lat = NORTH - 1; lat > SOUTH; lat -= 2.2) {
    for (let lon = WEST + 1; lon < EAST; lon += 2.2) {
      if (isLand(lat, lon)) dots.push({ lat, lon, d: distanceHome(lat, lon) });
    }
  }
  const farthest = Math.max(...dots.map((d) => d.d));

  let progress = 0, w = 0, h = 0;
  const xy = ({ lat, lon }) => [((lon - WEST) / (EAST - WEST)) * w, ((NORTH - lat) / (NORTH - SOUTH)) * h];

  function circle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function paint() {
    if (!w) return;
    ctx.clearRect(0, 0, w, h);

    const wave = progress * (farthest + 20);
    const r = Math.max(0.8, w / 520);
    for (const dot of dots) {
      const [x, y] = xy(dot);
      const lit = clamp((wave - dot.d) / 14);
      circle(x, y, r, 'rgba(124,120,166,0.4)');
      if (!lit) continue;
      // The front of the wave glows orange, then settles to soft white.
      const front = 1 - clamp((wave - dot.d - 8) / 22);
      circle(x, y, r * (1 + front * 0.6), `rgba(${216 + 39 * front},${214 - 72 * front},${236 - 235 * front},${lit * 0.85})`);
    }

    const [hx, hy] = xy(HOME);
    PLACES.forEach((place, i) => {
      const t = clamp((progress - 0.08 - i * 0.09) / 0.3);
      listItems[i].classList.toggle('is-lit', t === 1);
      if (!t) return;
      const [px, py] = xy(place);
      const color = i % 2 ? '#ffb14d' : '#ff8e01';
      const lift = Math.hypot(px - hx, py - hy) * 0.28;
      const cx = (hx + px) / 2, cy = Math.min(hy, py) - lift;

      ctx.save();
      ctx.strokeStyle = ctx.shadowColor = color;
      ctx.shadowBlur = 0;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      for (let s = 1; s <= 48; s++) {
        const u = (s / 48) * t, v = 1 - u;
        ctx.lineTo(v * v * hx + 2 * v * u * cx + u * u * px, v * v * hy + 2 * v * u * cy + u * u * py);
      }
      ctx.stroke();
      if (t === 1) {
        circle(px, py, 3.5, color);
        // Names are drawn only where there is room; the list below always has them.
        if (w > 640) {
          ctx.shadowBlur = 0;
          ctx.font = `500 11px ${getComputedStyle(canvas).fontFamily}`;
          ctx.textAlign = 'center';
          const [dx, dy] = NUDGE[place.name];
          const width = ctx.measureText(place.name).width;
          ctx.fillStyle = 'rgba(8,1,49,0.9)';
          ctx.fillRect(px + dx - width / 2 - 4, py + dy - 11, width + 8, 15);
          ctx.fillStyle = '#f5f4fb';
          ctx.fillText(place.name, px + dx, py + dy);
        }
      }
      ctx.restore();
    });

    ctx.save();
    ctx.shadowColor = '#ff8e01';
    ctx.shadowBlur = 0;
    circle(hx, hy, 5.5, '#ff8e01');
    ctx.restore();
  }

  const resizes = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  });
  resizes.observe(canvas);
  document.fonts.ready.then(paint);

  return {
    destroy: () => resizes.disconnect(),
    draw(next) {
      if (next === progress) return;
      progress = next;
      paint();
    },
  };
}
