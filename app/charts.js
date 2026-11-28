// StatistikNusa — grafik SVG buatan sendiri, tanpa pustaka.
// Setiap grafik mengembalikan string SVG lengkap dengan judul, sumbu,
// label nilai, dan <title> untuk aksesibilitas. Semua angka datang dari data.js.

const TEAL = "#0e6b7a";
const TEAL_DARK = "#0a4e5b";
const AMBER = "#e8a33d";
const AMBER_DARK = "#c9821f";
const INK = "#1c2b2e";
const MUTED = "#5c6f73";
const GRID = "#dfe7e6";
const GREEN = "#2e7d52";
const RED = "#b3402e";

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function frame({ title, width, height, children, caption }) {
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${esc(title)}">` +
    `<title>${esc(title)}</title>${children}</svg>` +
    (caption ? `<p class="chart-caption">${esc(caption)}</p>` : "")
  );
}

function yAxis({ top, bottom, min, max, x0, x1, format }) {
  const lines = [];
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = bottom - ((v - min) / (max - min)) * (bottom - top);
    lines.push(
      `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${x0 - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(format(v))}</text>`
    );
  }
  return lines.join("");
}

// Grafik garis dengan titik dan label nilai.
export function lineChart({ title, points, format = (v) => v.toFixed(1), unit = "", caption = "", height = 260 }) {
  const width = 640;
  const left = 52;
  const right = 16;
  const top = 18;
  const bottom = height - 34;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.25);
  max = niceMax(max * 1.05);
  const x = (i) => left + (i * (width - left - right)) / (points.length - 1);
  const y = (v) => bottom - ((v - min) / (max - min)) * (bottom - top);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(points.length - 1).toFixed(1)},${bottom} L${x(0).toFixed(1)},${bottom} Z`;
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#ffffff" stroke="${TEAL}" stroke-width="2.5"><title>${esc(p.label)}: ${esc(format(p.value))}${esc(unit)}</title></circle>` +
        `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${esc(format(p.value))}</text>`
    )
    .join("");
  const labels = points
    .map((p, i) => `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.label)}</text>`)
    .join("");
  return frame({
    title,
    width,
    height,
    caption,
    children:
      yAxis({ top, bottom, min, max, x0: left, x1: width - right, format }) +
      `<path d="${area}" fill="${TEAL}" opacity="0.08"/>` +
      `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
      dots +
      labels,
  });
}

// Grafik batang vertikal. Mendukung nilai negatif: garis nol digambar
// sebagai sumbu, batang negatif menjulur ke bawah dari garis itu.
export function barChart({ title, bars, format = (v) => v.toFixed(1), unit = "", caption = "", height = 260, highlightLast = false }) {
  const width = 640;
  const left = 52;
  const right = 16;
  const top = 26;
  const bottom = height - 34;
  const rawMin = Math.min(0, ...bars.map((b) => b.value));
  const rawMax = Math.max(...bars.map((b) => b.value));
  const min = rawMin < 0 ? -niceMax(-rawMin * 1.08) : 0;
  const max = niceMax(rawMax * 1.08);
  const y = (v) => bottom - ((v - min) / (max - min)) * (bottom - top);
  const slot = (width - left - right) / bars.length;
  const bw = Math.min(44, slot * 0.62);
  const rects = bars
    .map((b, i) => {
      const y0 = y(0);
      const yv = y(b.value);
      const rectY = Math.min(y0, yv);
      const h = Math.abs(y0 - yv);
      const cx = left + slot * i + slot / 2;
      const last = highlightLast && i === bars.length - 1;
      const fill = b.value < 0 ? RED : last ? AMBER : TEAL;
      const labelY = b.value < 0 ? yv + 15 : yv - 7;
      return (
        `<rect x="${(cx - bw / 2).toFixed(1)}" y="${rectY.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(b.label)}: ${esc(format(b.value))}${esc(unit)}</title></rect>` +
        `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${esc(format(b.value))}</text>` +
        `<text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(b.label)}</text>`
      );
    })
    .join("");
  const zeroLine = min < 0 ? `<line x1="${left}" y1="${y(0).toFixed(1)}" x2="${width - right}" y2="${y(0).toFixed(1)}" stroke="${INK}" stroke-width="1.2"/>` : "";
  return frame({
    title,
    width,
    height,
    caption,
    children: yAxis({ top, bottom, min, max, x0: left, x1: width - right, format }) + zeroLine + rects,
  });
}

// Grafik batang berkelompok (dua seri).
export function groupedBarChart({ title, groups, series, format = (v) => v.toFixed(1), unit = "", caption = "", height = 280 }) {
  const width = 640;
  const left = 52;
  const right = 16;
  const top = 30;
  const bottom = height - 52;
  const max = niceMax(Math.max(...groups.flatMap((g) => series.map((s) => g[s.key]))) * 1.08);
  const slot = (width - left - right) / groups.length;
  const bw = Math.min(30, (slot * 0.62) / series.length);
  const colors = [TEAL, AMBER];
  const rects = groups
    .map((g, i) => {
      const cx = left + slot * i + slot / 2;
      return series
        .map((s, j) => {
          const h = (g[s.key] / max) * (bottom - top);
          const x = cx - (series.length * bw) / 2 + j * bw;
          return `<rect x="${x.toFixed(1)}" y="${(bottom - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${colors[j]}"><title>${esc(g.label)} — ${esc(s.name)}: ${esc(format(g[s.key]))}${esc(unit)}</title></rect>`;
        })
        .join("") + `<text x="${cx.toFixed(1)}" y="${height - 30}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(g.label)}</text>`;
    })
    .join("");
  const legend = series
    .map(
      (s, j) =>
        `<rect x="${left + j * 150}" y="${height - 14}" width="12" height="12" rx="2" fill="${colors[j]}"/>` +
        `<text x="${left + j * 150 + 18}" y="${height - 4}" font-size="12" fill="${INK}">${esc(s.name)}</text>`
    )
    .join("");
  return frame({
    title,
    width,
    height,
    caption,
    children: yAxis({ top, bottom, min: 0, max, x0: left, x1: width - right, format }) + rects + legend,
  });
}

// Diagram donat dengan legenda dan persen.
export function donutChart({ title, slices, caption = "", height = 260 }) {
  const width = 640;
  const cx = 130;
  const cy = height / 2;
  const r = 92;
  const inner = 58;
  const total = slices.reduce((a, s) => a + s.value, 0);
  const palette = [TEAL, AMBER, "#3d9db0", "#7a5ea3", "#4d8a5f", "#c96a3b", "#8a9a3b", "#5b7fa6", "#a65b7a", "#6b7a80"];
  let angle = -90;
  const paths = slices
    .map((s, i) => {
      const frac = s.value / total;
      const a0 = (angle * Math.PI) / 180;
      const a1 = ((angle + frac * 360) * Math.PI) / 180;
      angle += frac * 360;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const xi1 = cx + inner * Math.cos(a1);
      const yi1 = cy + inner * Math.sin(a1);
      const xi0 = cx + inner * Math.cos(a0);
      const yi0 = cy + inner * Math.sin(a0);
      return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${palette[i % palette.length]}"><title>${esc(s.name)}: ${esc(s.value.toFixed(2))}%</title></path>`;
    })
    .join("");
  const legend = slices
    .map((s, i) => {
      const y = 24 + i * 22;
      return (
        `<rect x="260" y="${y - 10}" width="12" height="12" rx="2" fill="${palette[i % palette.length]}"/>` +
        `<text x="280" y="${y}" font-size="12.5" fill="${INK}">${esc(s.name)}</text>` +
        `<text x="620" y="${y}" text-anchor="end" font-size="12.5" font-weight="700" fill="${INK}">${s.value.toFixed(2)}%</text>`
      );
    })
    .join("");
  return frame({
    title,
    width,
    height,
    caption,
    children:
      paths +
      `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${TEAL_DARK}">${slices.length}</text>` +
      `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">kelompok</text>` +
      legend,
  });
}

// Batang horizontal untuk peringkat (mis. provinsi terpadat).
export function hbarChart({ title, rows, format = (v) => v.toFixed(2), unit = "", caption = "", height = 300 }) {
  const width = 640;
  const left = 150;
  const right = 70;
  const top = 12;
  const bottom = height - 12;
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  const slot = (bottom - top) / rows.length;
  const bh = Math.min(22, slot * 0.6);
  const bars = rows
    .map((r, i) => {
      const y = top + slot * i + (slot - bh) / 2;
      const w = (r.value / max) * (width - left - right);
      return (
        `<text x="${left - 10}" y="${(y + bh / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(r.label)}</text>` +
        `<rect x="${left}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${bh}" rx="3" fill="${i === 0 ? AMBER : TEAL}"><title>${esc(r.label)}: ${esc(format(r.value))}${esc(unit)}</title></rect>` +
        `<text x="${(left + w + 8).toFixed(1)}" y="${(y + bh / 2 + 4).toFixed(1)}" font-size="12.5" font-weight="700" fill="${INK}">${esc(format(r.value))}</text>`
      );
    })
    .join("");
  return frame({ title, width, height, caption, children: bars });
}

export const COLORS = { teal: TEAL, tealDark: TEAL_DARK, amber: AMBER, amberDark: AMBER_DARK, ink: INK, muted: MUTED, green: GREEN, red: RED };
