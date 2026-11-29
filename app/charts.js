// Hearth — pure-SVG charts. No libraries, no network: every chart is drawn
// from the same figures data.js computes, so a chart can never disagree
// with the numbers beside it.

export function barChart(rows, opts = {}) {
  // rows: [{ label, value, color, max }] — horizontal bars, largest first.
  const width = opts.width ?? 560;
  const rowH = opts.rowH ?? 34;
  const labelW = opts.labelW ?? 118;
  const height = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const barMax = width - labelW - 78;
  const bars = rows.map((r, i) => {
    const y = 4 + i * rowH;
    const w = Math.max(2, (r.value / max) * barMax);
    const pct = Math.round((r.value / max) * 100);
    return `<g>
      <text x="0" y="${y + 15}" class="chart-label">${escapeHtml(r.label)}</text>
      <rect x="${labelW}" y="${y}" width="${w}" height="20" rx="4" fill="${r.color}" />
      <text x="${labelW + w + 8}" y="${y + 15}" class="chart-value">${r.valueText ?? '$' + Math.round(r.value).toLocaleString('en-US')}</text>
      <title>${escapeHtml(r.label)}: ${pct}% of largest</title>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Spending by category bar chart">${bars}</svg>`;
}

export function donutChart(segments, opts = {}) {
  // segments: [{ label, value, color }] — ring chart with a total in the middle.
  const size = opts.size ?? 220;
  const r = 82;
  const cx = size / 2;
  const cy = size / 2;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let acc = 0;
  const arcs = segments.map((s) => {
    const start = acc / total;
    acc += s.value;
    const end = acc / total;
    return donutArc(cx, cy, r, start, end, s.color, s.label, s.value);
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending share donut chart">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8e2d6" stroke-width="26" />
    ${arcs}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString('en-US')}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">spent in Nov</text>
  </svg>`;
}

function donutArc(cx, cy, r, startFrac, endFrac, color, label, value) {
  const a0 = startFrac * Math.PI * 2 - Math.PI / 2;
  const a1 = endFrac * Math.PI * 2 - Math.PI / 2;
  const large = (endFrac - startFrac) > 0.5 ? 1 : 0;
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  if (endFrac - startFrac >= 0.999) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="26" />`;
  }
  return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${color}" stroke-width="26"><title>${escapeHtml(label)}: $${Math.round(value).toLocaleString('en-US')}</title></path>`;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
