// Hand-drawn illustration kit. Draws people, furniture and medical items with sketchy ink lines.
// Used by build.js to make the animated scenes (scene-*.svg). Needs rough.esm.js (MIT licence, roughjs.com).
import rough from './rough.esm.js';
const G = rough.generator();

export const INK = '#10261C';
export const P = {
  ink: INK, deep: '#0A3B29', green: '#0B6B46', yellow: '#F3BE22', blue: '#203C8F', red: '#A32A25',
  mint: '#D5E6DA', sage: '#9CC5AE', leaf: '#4E9A6E', scrub: '#2E8C68', sky: '#B9CBEF', navy: '#2D467F',
  cream: '#FBF6E7', paper: '#F4EFE0', wood: '#C9935C', woodD: '#9C6B3E', white: '#FFFFFF', grey: '#CFD3CF', steel: '#9AA7A1',
  pink: '#E9A3A0', rose: '#D9706A', mauve: '#8E5C86', saffron: '#E58A2E', lilac: '#B7A6D8', sand: '#E9D7B0',
  skin: ['#E3B089', '#CF9369', '#B57850', '#8F5B3A'], hair: '#1F1713', grey2: '#D9D7D2', beard: '#F1EEE6'
};

let SEED = 7;
const r1 = n => (Math.round(n * 10) / 10).toString();
const tidy = d => d.replace(/-?\d*\.\d+(e-?\d+)?/g, m => r1(+m)).replace(/ M/g, 'M').replace(/, /g, ',');
const paths = (dr) => G.toPaths(dr).map(p => p.d).join('');

/* ---------- ink: three hand-drawn versions of one line, swapped a few times a second ---------- */
export function ink(d, o = {}) {
  const w = o.w ?? 2.5, s = o.seed ?? (SEED += 3), out = [];
  for (let i = 0; i < 3; i++) {
    const dd = tidy(paths(G.path(d, { roughness: o.r ?? 1.05, bowing: o.b ?? 0.9, stroke: INK, strokeWidth: w, seed: s + i * 97, disableMultiStroke: !o.multi, preserveVertices: true })));
    out.push(`<path class="k k${i + 1}" d="${dd}"${w !== 2.5 ? ` stroke-width="${w}"` : ''}${o.col ? ` stroke="${o.col}"` : ''}/>`);
  }
  return out.join('');
}
/* flat colour, printed a little off the ink line, like a riso print */
export const fill = (d, c, o = {}) => c ? `<path d="${d}" fill="${c}"${o.op ? ` opacity="${o.op}"` : ''} transform="translate(${o.dx ?? 1.6} ${o.dy ?? 1.3})"/>` : '';
/* marker hatching for shade */
export function hatch(d, c, o = {}) {
  return `<path d="${tidy(paths(G.path(d, { fill: c, fillStyle: 'hachure', hachureAngle: o.a ?? -48, hachureGap: o.gap ?? 5.5, fillWeight: o.w ?? 1.3, stroke: 'none', roughness: 1.2, seed: o.seed ?? (SEED += 3) })))}" fill="none" stroke="${c}" stroke-width="${o.w ?? 1.3}"${o.op ? ` opacity="${o.op}"` : ''} stroke-linecap="round"/>`;
}
export const shape = (d, c, o = {}) => fill(d, c, o) + (o.noInk ? '' : ink(d, o));

/* ---------- path helpers ---------- */
export const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
export const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
export const rr = (x, y, w, h, r = 6) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`;
export const line = (...p) => 'M' + p.map(a => a.join(' ')).join('L');
/* limb: rounded and tapered, from its joint (0,0) straight down to length L */
export const limb = (L, a, b) => `M${-a / 2} 0Q${-a / 2} ${-a / 2} 0 ${-a / 2}Q${a / 2} ${-a / 2} ${a / 2} 0L${b / 2} ${L}Q${b / 2} ${L + b / 2} 0 ${L + b / 2}Q${-b / 2} ${L + b / 2} ${-b / 2} ${L}z`;

const T = (x, y, a = 0) => `translate(${r1(x)} ${r1(y)})${a ? ` rotate(${r1(a)})` : ''}`;
const grp = (inner, cls) => cls ? `<g class="${cls}">${inner}</g>` : inner;

/* ---------- a person ----------
  Drawn facing right; dir:-1 mirrors. Joint angles in degrees. Positive = forward (towards the face).
  pose: {lean, head, armB:[shoulder,elbow], armF:[..], legB:[hip,knee], legF:[..]}
  anim: CSS class names for moving parts: body, torso, chest, head, eyes, armB, foreB, armF, foreF, legB, shinB, legF, shinF
  hold: {F: svg in the front hand, B: svg in the back hand} drawn in hand coordinates (hand centre 0,0)
*/
export function person(o) {
  const s = o.s ?? 1, dir = o.dir ?? 1, sk = o.skin ?? P.skin[1], top = o.top ?? {}, po = o.pose ?? {}, an = o.anim ?? {};
  const cloth = top.c ?? P.blue, len = top.len ?? 4, pants = o.pants ?? P.navy, shoe = o.shoe ?? '#3A2E28';
  const longSleeve = top.sleeve === 'long', sleeveL = longSleeve ? 999 : (top.sleeve === 'none' ? 0 : 24);
  /* torso */
  const tw = top.wide ?? 0;
  const torsoD = `M-9 -93Q-21 -92 ${-24 - tw} -80Q${-23 - tw} -60 -19 -42Q${-23 - tw} -20 ${-22 - tw} 2${len > 6 ? `L${-26 - tw} ${len}Q0 ${len + 5} ${26 + tw} ${len}` : `Q0 ${6} ${22 + tw} 2`}${len > 6 ? `L${22 + tw} 2` : ''}Q${23 + tw} -20 19 -42Q${23 + tw} -60 ${24 + tw} -80Q21 -92 9 -93Z`;
  let det = '';
  if (top.kind === 'scrubs') det = ink('M-10 -92L1 -74L10 -92', { w: 1.8 }) + ink('M6 -60h11v12', { w: 1.6 });
  if (top.kind === 'coat') det = ink(`M-9 -92L-1 -62L-1 ${len}M9 -92L3 -62`, { w: 1.8 }) + ink(`M7 -30h12v10`, { w: 1.6 });
  if (top.kind === 'kurta') det = ink('M0 -93L0 -62', { w: 1.6 }) + `<circle cx="1.5" cy="-80" r="1.6" fill="${INK}"/><circle cx="1.5" cy="-70" r="1.6" fill="${INK}"/>`;
  if (top.kind === 'vest') det = shape(`M-9 -92Q-19 -88 ${-21 - tw} -76L-19 -40L${-20 - tw} 4Q-6 8 -2 4L-2 -60Z`, top.vest ?? P.woodD, { w: 1.9 });
  if (top.kind === 'shirt') det = ink('M-9 -92L0 -84L9 -92M0 -84V0', { w: 1.7 });
  if (top.dupatta) det += shape(`M-14 -90Q6 -64 20 -30Q24 -20 18 -12Q6 -40 -18 -80Z`, top.dupatta, { w: 1.9 });
  if (top.shawl) det += shape(`M-24 -84Q-26 -94 -8 -95Q10 -96 24 -84Q28 -66 22 -52Q4 -60 -22 -54Q-28 -66 -24 -84Z`, top.shawl, { w: 2 });
  if (top.belly) det += hatch(`M-18 -40Q0 -30 18 -40L20 -4L-20 -4Z`, '#00000022', { gap: 7 });
  const shade = hatch(`M${-22 - tw} -78Q${-21 - tw} -40 ${-21 - tw} 0L-12 0Q-15 -40 -15 -80Z`, top.shade ?? '#0000002a', { gap: 6, w: 1.1 });

  /* legs */
  const leg = (side) => {
    const [hip, knee] = (side === 'B' ? po.legB : po.legF) ?? [0, 0], x = side === 'B' ? -8 : 9;
    const thigh = shape(limb(64, 21, 17), pants);
    const shin = shape(limb(60, 16, 13), o.bare ? sk : pants) + shape(`M-7 60Q-9 70 1 72L21 72Q26 68 20 63Q11 59 5 58Z`, shoe, { w: 2 });
    return `<g transform="${T(x, -1, -hip)}">${grp(thigh + `<g transform="${T(0, 64, knee)}">${grp(shin, an['shin' + side])}</g>`, an['leg' + side])}</g>`;
  };
  /* arms */
  const arm = (side) => {
    const [sh, el] = (side === 'B' ? po.armB : po.armF) ?? [0, 0], x = side === 'B' ? -11 : 12;
    const upSkin = sleeveL < 50 ? shape(limb(50, 14, 12), sk) : '';
    const sleeve = sleeveL ? shape(limb(Math.min(sleeveL, 50), 18, longSleeve ? 14 : 17), cloth, { w: 2.1 }) : '';
    const fore = (longSleeve ? shape(limb(42, 13.5, 12), cloth) + shape(circ(0, 49, 8), sk) : shape(limb(44, 12.5, 11), sk) + shape(circ(0, 49, 8.2), sk));
    const hold = (o.hold ?? {})[side] ?? '';
    return `<g transform="${T(x, -82, -sh)}">${grp(upSkin + sleeve + ((o.onArm ?? {})[side] ?? '') + `<g transform="${T(0, 50, -el)}">${grp(fore + (hold ? `<g transform="translate(0 49)">${hold}</g>` : ''), an['fore' + side])}</g>`, an['arm' + side])}</g>`;
  };
  /* head */
  const hr = o.hair ?? { st: 'short' }, hc = hr.c ?? P.hair, f = o.face ?? {};
  const back = {
    bun: shape(circ(-20, -18, 10), hc, { w: 2 }),
    pony: shape('M-20 -10Q-38 2 -32 26Q-24 14 -16 -2Z', hc, { w: 2 }),
    long: shape('M-22 -14Q-30 18 -18 34Q-6 26 -6 6Z', hc, { w: 2 }),
    braid: shape('M-18 -6Q-26 20 -22 46Q-14 48 -12 30Q-10 10 -8 -2Z', hc, { w: 2 }) + ink('M-22 14q6 3 9 0M-21 26q6 3 9 0M-20 38q5 3 8 0', { w: 1.4 })
  }[hr.st] ?? '';
  const cap = {
    short: 'M-22 -6Q-26 -30 -4 -36Q18 -38 24 -20Q14 -26 4 -22Q-6 -24 -10 -12Q-14 -8 -22 -6Z',
    bun: 'M-23 -4Q-27 -32 -2 -36Q20 -36 24 -18Q10 -28 -4 -20Q-12 -10 -23 -4Z',
    pony: 'M-23 -4Q-27 -32 -2 -36Q20 -36 24 -18Q10 -28 -4 -20Q-12 -10 -23 -4Z',
    long: 'M-23 -2Q-28 -32 -2 -36Q20 -36 24 -16Q10 -28 -4 -20Q-14 -8 -23 -2Z',
    braid: 'M-23 -4Q-27 -32 -2 -36Q20 -36 24 -18Q10 -28 -4 -20Q-12 -10 -23 -4Z',
    grey: 'M-23 -2Q-24 -12 -18 -16Q-22 -6 -14 -2Q-20 0 -23 -2ZM12 -30Q18 -28 22 -22Q16 -26 12 -30Z',
    turban: 'M-25 -6Q-30 -34 -4 -42Q22 -44 26 -18Q20 -20 16 -14Q-2 -22 -25 -6Z'
  }[hr.st] ?? '';
  let turbanDet = hr.st === 'turban' ? ink('M-20 -22Q2 -38 22 -26M-16 -12Q4 -30 20 -18', { w: 1.6 }) : '';
  const eyeO = (x, y, k) => f.eyes === 'closed' ? ink(`M${x - 3.5} ${y}q3.5 3 7 0`, { w: 1.7 }) : `<ellipse cx="${x}" cy="${y}" rx="${k * 2.4}" ry="${k * 3.1}" fill="${INK}"/>`;
  const eyes = grp(eyeO(12, -2, 1) + eyeO(-1, -2, .9), an.eyes);
  const mouth = { smile: 'M5 12q6 5 11 -1', calm: 'M7 13q4 1.5 8 0', open: 'M8 11q4 -1 6 2q-3 4 -6 -2', sad: 'M7 14q4 -3 8 0' }[f.mouth ?? 'smile'];
  const brows = f.brows === false ? '' : ink('M8 -10q4 -3 8 -1M-4 -10q3 -2 6 -1', { w: 1.5 });
  const glasses = f.glasses ? ink(`${circ(12, -2, 7)}${circ(-1, -2, 6)}M5 -3h1`, { w: 1.5 }) : '';
  const beard = f.beard ? shape('M-14 6Q-12 30 6 32Q22 30 23 10Q14 18 4 18Q-6 16 -14 6Z', f.beardC ?? P.beard, { w: 1.9 }) + ink('M6 12q6 -3 12 0', { w: 1.6 }) : '';
  const bindi = f.bindi ? `<circle cx="7" cy="-15" r="1.9" fill="${P.red}"/>` : '';
  const head = back + shape(ell(2, 0, 23, 25.5), sk) + shape(circ(-12, 2, 5.5), sk, { w: 1.8 }) + (cap ? shape(cap, hc, { w: 2 }) : '') + turbanDet
    + `<ellipse cx="13" cy="8" rx="5" ry="3" fill="${P.rose}" opacity=".35"/>` + eyes + brows + ink('M20 0q5 6 0 7', { w: 1.6 }) + ink(mouth, { w: 1.7 }) + glasses + beard + bindi + (o.headwear ?? '');
  const neck = shape(limb(12, 13, 12), sk, { w: 2 });
  const torso = `<g transform="rotate(${-(po.lean ?? 0) * -1})">${grp(arm('B') + grp(shape(torsoD, cloth) + shade + det, an.chest) + (o.chestExtra ?? '')
    + `<g transform="translate(1 -104)">${neck}</g><g transform="${T(2, -100, po.head ?? 0)}">${grp(`<g transform="translate(1 -24)">${head}</g>`, an.head)}</g>` + arm('F'), an.torso)}</g>`;
  const lapL = o.lap === true ? 56 : o.lap;
  const lap = o.lap ? shape(`M-25 -8Q-26 14 -12 17L${lapL} 15Q${lapL + 9} 4 ${lapL} -9Q20 -14 -25 -8Z`, cloth) + hatch(`M-20 6L${lapL} 6L${lapL} 14L-12 16Z`, '#0000002a', { gap: 6 }) : '';
  const legs = (o.noLegs ? '' : leg('B') + leg('F')) + lap;
  return `<g transform="translate(${r1(o.x)} ${r1(o.y)}) scale(${r1(dir * s)} ${r1(s)})">${grp((o.under ?? '') + legs + torso + (o.over ?? ''), an.body)}</g>`;
}

/* a person lying in bed: head on the pillow, body under a blanket (facing up, head on the left) */
export function lying(o) {
  const sk = o.skin ?? P.skin[1], hr = o.hair ?? { st: 'grey' }, hc = hr.c ?? P.grey2, f = o.face ?? {};
  const eyes = f.eyes === 'open' ? `<ellipse cx="6" cy="-6" rx="2.3" ry="3" fill="${INK}"/><ellipse cx="17" cy="-2" rx="2.2" ry="2.8" fill="${INK}"/>` : ink('M2 -6q3.5 3 7 0M14 -2q3.5 3 7 0', { w: 1.6 });
  const head = shape(ell(0, 0, 23, 25), sk) + (hr.st === 'grey' ? shape('M-22 -6Q-26 -22 -12 -28Q-20 -16 -16 -4Z', hc, { w: 1.8 }) : shape('M-22 -2Q-28 -30 0 -26Q-14 -18 -14 0Z', hc, { w: 1.8 }))
    + grp(eyes, o.anim?.eyes) + ink('M22 -12q7 3 3 8', { w: 1.6 }) + ink(f.mouth === 'open' ? 'M12 12q4 -2 6 2q-3 3 -6 -2' : 'M9 12q5 4 10 0', { w: 1.6 })
    + `<ellipse cx="10" cy="8" rx="5" ry="3" fill="${P.rose}" opacity=".3"/>` + (f.beard ? shape('M-4 14Q4 30 22 22Q26 12 20 8Q12 18 -4 14Z', P.beard, { w: 1.8 }) : '');
  const L = o.len ?? 230, b = o.blanket ?? P.yellow;
  const blanket = `M30 -14Q60 -34 110 -30Q${L - 40} -38 ${L} -22Q${L + 10} 0 ${L} 26L30 30Q20 6 30 -14Z`;
  return `<g transform="translate(${o.x} ${o.y})">${grp(`<g transform="rotate(${o.headTilt ?? -70})">${grp(head, o.anim?.head)}</g>`, '')}${grp(shape(blanket, b) + hatch(`M40 14Q120 22 ${L - 10} 14L${L} 24L32 28Z`, '#0000002e', { gap: 6 }) + ink(`M70 -24Q74 0 70 26M${L - 70} -30Q${L - 64} 0 ${L - 70} 26`, { w: 1.5 }) + (o.onBlanket ?? ''), o.anim?.chest)}</g>`;
}

/* ---------- things ---------- */
export const floor = (y, x0 = 20, x1 = 580) => ink(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 3} ${x1} ${y - 1}`, { w: 2.1 });
export const shadow = (x, y, rx, ry = 7) => hatch(ell(x, y, rx, ry), '#10261C55', { gap: 4.5, w: 1.1 });
export const blob = (cx, cy, rx, ry, c) => fill(`M${cx - rx} ${cy}C${cx - rx} ${cy - ry * 1.1} ${cx + rx * .6} ${cy - ry * 1.15} ${cx + rx} ${cy - ry * .2}C${cx + rx * 1.1} ${cy + ry * .9} ${cx - rx * .3} ${cy + ry * 1.2} ${cx - rx} ${cy}Z`, c, { dx: 0, dy: 0 });
export function bed(x, y, w = 300, o = {}) { // y = mattress top, bed head on the left
  return shape(rr(x - 14, y - 70, 22, 130, 8), o.frame ?? P.wood) + shape(rr(x + w - 8, y - 20, 18, 80, 7), o.frame ?? P.wood)
    + shape(rr(x, y, w, 30, 10), P.white) + hatch(rr(x + 4, y + 18, w - 8, 12, 5), '#10261C40', { gap: 5 })
    + ink(`M${x + 8} ${y + 60}v-30M${x + w - 6} ${y + 60}v-30`, { w: 2.4 })
    + shape(`M${x + 6} ${y + 4}Q${x + 2} ${y - 26} ${x + 32} ${y - 28}Q${x + 72} ${y - 30} ${x + 76} ${y - 4}Q${x + 60} ${y + 6} ${x + 6} ${y + 4}Z`, P.white, { w: 2.1 });
}
export function chair(x, y, c = P.green, o = {}) { // y = seat top, faces right
  return shape(rr(x - 34, y - 92, 22, 104, 9), c) + shape(rr(x - 36, y, 80, 24, 9), c) + hatch(rr(x - 34, y + 12, 76, 12, 5), '#0000002e')
    + ink(`M${x - 26} ${y + 24}l-4 40M${x + 32} ${y + 24}l4 40`, { w: 2.6 }) + (o.arm === false ? '' : shape(rr(x - 30, y - 30, 62, 16, 8), c, { w: 2 }));
}
export function table(x, y, w = 120, c = P.wood, h = 70) { return shape(rr(x, y, w, 12, 4), c) + ink(`M${x + 12} ${y + 12}l-3 ${h}M${x + w - 12} ${y + 12}l3 ${h}`, { w: 2.6 }) }
export function plant(x, y, k = 1, cls = 'sw') {
  const leaves = [[-10, -58, -30], [4, -66, 8], [16, -52, 34], [-18, -40, -52], [20, -36, 56]].map(([lx, ly, a], i) => `<g transform="translate(${x} ${y - 30 * k}) scale(${k})"><g class="${cls}${i % 2 ? ' sw2' : ''}">${shape(`M0 0Q${lx * .4 - 8} ${ly * .5} ${lx} ${ly}Q${lx * .6 + 8} ${ly * .5} 0 0Z`, i % 2 ? P.leaf : P.green, { w: 1.8 })}</g></g>`).join('');
  return leaves + shape(`M${x - 22 * k} ${y - 34 * k}h${44 * k}l${-6 * k} ${34 * k}h${-32 * k}z`, P.saffron);
}
export function windowF(x, y, w = 120, h = 110, o = {}) {
  return shape(rr(x, y, w, h, 4), o.sky ?? '#DCE8F6') + (o.inner ?? '') + ink(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, { w: 2 })
    + shape(`M${x - 10} ${y - 8}Q${x + 10} ${y + h / 2} ${x - 4} ${y + h + 10}L${x - 18} ${y + h + 10}L${x - 18} ${y - 8}Z`, o.curtain ?? P.yellow, { w: 2 })
    + shape(`M${x + w + 10} ${y - 8}Q${x + w - 10} ${y + h / 2} ${x + w + 4} ${y + h + 10}L${x + w + 18} ${y + h + 10}L${x + w + 18} ${y - 8}Z`, o.curtain ?? P.yellow, { w: 2 }) + ink(`M${x - 24} ${y - 10}H${x + w + 24}`, { w: 2.6 });
}
export function clock(x, y, r = 24) {
  return shape(circ(x, y, r), P.white) + `<g transform="translate(${x} ${y})"><g class="hand-m">${ink(`M0 0V${-r * .72}`, { w: 2 })}</g><g class="hand-h">${ink(`M0 0V${-r * .45}`, { w: 2.4 })}</g></g>` + `<circle cx="${x}" cy="${y}" r="2.4" fill="${INK}"/>`;
}
export function frame(x, y, w, h, inner = '') { return shape(rr(x, y, w, h, 3), P.cream) + inner }
export const sun = (x, y, r = 18) => shape(circ(x, y, r), P.yellow) + ink(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M${x + Math.cos(a) * (r + 6)} ${y + Math.sin(a) * (r + 6)}L${x + Math.cos(a) * (r + 13)} ${y + Math.sin(a) * (r + 13)}` }).join(''), { w: 2 });
export const moon = (x, y, r = 16) => shape(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r * .9} ${y + r * .55}A${r * .8} ${r * .8} 0 1 1 ${x} ${y - r}Z`, P.yellow);
export const star = (x, y, k = 1) => ink(`M${x} ${y - 6 * k}v${12 * k}M${x - 6 * k} ${y}h${12 * k}`, { w: 1.8 });
export const heart = (x, y, k = 1, c = P.red) => shape(`M${x} ${y + 9 * k}C${x - 16 * k} ${y - 2 * k} ${x - 8 * k} ${y - 14 * k} ${x} ${y - 5 * k}C${x + 8 * k} ${y - 14 * k} ${x + 16 * k} ${y - 2 * k} ${x} ${y + 9 * k}Z`, c, { w: 1.8 });
/* hand-drawn animation runs "on twos": about 12 drawings a second, like a cartoon. It also keeps phones cool. */
export function stepify(css, fps = 12) {
  const stops = {}, re = /@keyframes\s+([\w-]+)\s*\{/g; let m;
  while ((m = re.exec(css))) { let i = re.lastIndex, d = 1; const st = i; while (d && i < css.length) { if (css[i] === '{') d++; else if (css[i] === '}') d--; i++ }
    const body = css.slice(st, i - 1), pts = new Set([0, 100]); for (const x of body.matchAll(/([^{}]+)\{[^{}]*\}/g)) x[1].split(',').forEach(v => { v = v.trim(); pts.add(v === 'from' ? 0 : v === 'to' ? 100 : parseFloat(v)) });
    const a = [...pts].filter(v => !isNaN(v)).sort((p, q) => p - q); stops[m[1]] = Math.max(...a.slice(1).map((v, i) => v - a[i])) / 100 }
  return css.replace(/animation:([^;}]+)/g, (all, v) => {
    const t = v.trim().split(/\s+(?![^(]*\))/), name = t.find(x => stops[x] !== undefined), dur = t.find(x => /^[\d.]+m?s$/.test(x));
    if (!name || !dur || name === 'bo') return all;
    const sec = dur.endsWith('ms') ? parseFloat(dur) / 1000 : parseFloat(dur), n = Math.max(1, Math.round(stops[name] * sec * fps));
    return 'animation:' + t.filter(x => !/^(linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end)$|^(steps|cubic-bezier)\(/.test(x)).join(' ') + ` steps(${n})`;
  });
}
export function svgScene(w, h, body, css = '', label = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img"${label ? ` aria-label="${label}"` : ''}><style>${(`svg{--b1:visible;--b2:hidden;--b3:hidden;animation:bo .42s infinite}.k{fill:none;stroke:${INK};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.k1{visibility:var(--b1)}.k2{visibility:var(--b2)}.k3{visibility:var(--b3)}@keyframes bo{0%{--b1:visible;--b2:hidden;--b3:hidden}33.33%{--b1:hidden;--b2:visible;--b3:hidden}66.66%{--b1:hidden;--b2:hidden;--b3:visible}100%{--b1:hidden;--b2:hidden;--b3:visible}}
.sw{animation:sw 4.6s ease-in-out infinite;transform-origin:0 0}.sw2{animation-duration:5.4s;animation-delay:-1.3s}@keyframes sw{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
.hand-m{animation:spin 9s linear infinite}.hand-h{animation:spin 108s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.blink{transform-box:fill-box;transform-origin:center;animation:blink 4.3s infinite}@keyframes blink{0%,93%,100%{transform:none}95.5%{transform:scaleY(.1)}}
.breathe{transform-box:fill-box;transform-origin:50% 100%;animation:breathe 3.6s ease-in-out infinite}@keyframes breathe{0%,100%{transform:none}45%{transform:scale(1.012,1.028)}}
${css}`.replace(/^/, '') + `
@media (prefers-reduced-motion:reduce){*{animation:none!important}svg{--b1:visible;--b2:hidden;--b3:hidden}}`)}</style>${body}</svg>`;
}
export const resetSeed = n => { SEED = n };

/* ---------- motion helpers ---------- */
/* two-joint reach: from a shoulder (local, facing right) to a target. Returns [shoulder, elbow] in rig degrees */
export function reach(dx, dy, L1 = 50, L2 = 49, bend = 1) {
  let d = Math.hypot(dx, dy); d = Math.min(d, L1 + L2 - .5);
  const th = Math.atan2(dx, dy), c = (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), el = (Math.PI - Math.acos(Math.max(-1, Math.min(1, c)))) * bend;
  const a1 = th - Math.atan2(L2 * Math.sin(el), L1 + L2 * Math.cos(el));
  return [a1 * 180 / Math.PI, el * 180 / Math.PI];
}
/* CSS keyframes from samples. vals: angle per sample (degrees, rig convention), sign: how the rig turns it into rotate() */
export function kf(name, vals, sign = -1, ease = '') {
  const n = vals.length, base = vals[0];
  return `@keyframes ${name}{${vals.map((v, i) => `${r1(i * 100 / (n - 1))}%{transform:rotate(${r1(sign * (v - base))}deg)}`).join('')}}`;
}
export const smooth = (t) => t * t * (3 - 2 * t);
/* point helpers in a rig (facing right, scale s, lean in degrees) */
export function rigPoint(o, lx, ly) { const a = (o.lean ?? 0) * Math.PI / 180, x = lx * Math.cos(a) - ly * Math.sin(a), y = lx * Math.sin(a) + ly * Math.cos(a); return [o.x + (o.dir ?? 1) * (o.s ?? 1) * x, o.y + (o.s ?? 1) * y] }

/* forward and inverse arm movement for a rig (any facing). side 'F' or 'B' */
const SH = { F: [12, -82], B: [-11, -82] }, L1 = 50, L2 = 49;
export function shoulderW(o, side) { return rigPoint(o, ...SH[side]) }
export function handW(o, side, sh, el) {
  const [sx, sy] = shoulderW(o, side), d = o.dir ?? 1, s = o.s ?? 1, L = (o.lean ?? 0), a = (sh - L) * Math.PI / 180, b = (sh + el - L) * Math.PI / 180;
  return [sx + d * s * (L1 * Math.sin(a) + L2 * Math.sin(b)), sy + s * (L1 * Math.cos(a) + L2 * Math.cos(b))];
}
export function armTo(o, side, tx, ty, bend = 1) {
  const [sx, sy] = shoulderW(o, side), d = o.dir ?? 1, s = o.s ?? 1;
  const [a, el] = reach(d * (tx - sx) / s, (ty - sy) / s, L1, L2, bend);
  return [a + (o.lean ?? 0), el];
}

/* walking: hip and knee angles for both legs over one stride (t 0..1) */
export function stride(t, A = 18, K = 30) {
  const f = 2 * Math.PI * t, kn = (ph) => 4 + K * Math.pow(Math.max(0, Math.cos(f + ph)), 1.4);
  return { hipF: A * Math.sin(f), kneeF: kn(0), hipB: A * Math.sin(f + Math.PI), kneeB: kn(Math.PI), bob: -2.5 * Math.abs(Math.sin(f)) };
}
export const tx = (name, vals, unit = 'px', axis = 'Y') => `@keyframes ${name}{${vals.map((v, i) => `${r1(i * 100 / (vals.length - 1))}%{transform:translate${axis}(${r1(v)}${unit})}`).join('')}}`;
export function stick(len = 150) { return ink(`M0 0L0 ${len}M0 0q-2 -14 -14 -12`, { w: 3.4 }) }
export function bundle(o = {}) { // a swaddled baby, head on the right
  return shape(`M-34 -10Q-40 12 -18 18L22 16Q34 6 26 -12Q0 -24 -34 -10Z`, o.c ?? P.sky) + ink('M-20 -14Q-10 4 -24 16M0 -18Q8 2 -2 18', { w: 1.5 })
    + shape(circ(30, -4, 13), o.skin ?? P.skin[0], { w: 2 }) + shape(`M20 -12Q28 -24 42 -12Q34 -8 20 -12Z`, o.hat ?? P.yellow, { w: 1.8 }) + ink('M28 -2q3 2 6 0', { w: 1.4 });
}
export function stairs(x, y, n = 5, sw = 56, sh = 34, c = P.sand) { // bottom-left corner (x,y), going up to the right
  let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `V${y - (i + 1) * sh}H${x + (i + 1) * sw}`; d += `V${y}Z`;
  return shape(d, c) + ink(Array.from({ length: n }, (_, i) => `M${x + i * sw} ${y - (i + 1) * sh}v${sh * (i + 1)}`).join(''), { w: 1.4 });
}
export function screen(x, y, w, h, inner = '', c = '#18332A') { return shape(rr(x, y, w, h, 6), c) + inner }
export function monitorStand(x, y, h = 150) { return ink(`M${x} ${y}V${y + h}M${x - 26} ${y + h}h52`, { w: 3 }) }
export function ivStand(x, y, h = 210) { return ink(`M${x} ${y}V${y + h}M${x - 24} ${y + h}h48M${x - 18} ${y + 4}h36`, { w: 2.8 }) + shape(`M${x - 22} ${y + 8}h22v40q0 10 -11 10q-11 0 -11 -10z`, '#E3F0F6', { w: 2 }) + ink(`M${x - 11} ${y + 58}v14`, { w: 2 }) }
export function laptop(x, y, w = 110, inner = '') { return shape(`M${x} ${y}h${w}l-6 -70h${-w + 12}z`, '#2B3A36') + shape(`M${x + 9} ${y - 64}h${w - 18}l3 56h${-w + 12}z`, '#DDEBE3', { w: 1.6 }) + inner + shape(rr(x - 12, y, w + 24, 8, 3), P.steel, { w: 2 }) }
export function book(o = {}) { return shape('M-18 -12L0 -8L18 -12L18 10L0 14L-18 10Z', o.c ?? P.red, { w: 1.9 }) + ink('M0 -8V14', { w: 1.5 }) }
export function cup(x, y, c = P.white) { return shape(`M${x - 9} ${y - 18}h18l-2 18h-14z`, c, { w: 1.8 }) + ink(`M${x + 9} ${y - 14}q8 0 6 7q-2 4 -7 3`, { w: 1.6 }) }
export function steam(x, y, cls = 'stm') { return `<g class="${cls}">${ink(`M${x} ${y}q-6 -8 0 -16q6 -8 0 -16`, { w: 1.6, col: '#10261C88' })}</g>` }
export function tree(x, y, k = 1, c = P.leaf) { return ink(`M${x} ${y}V${y - 60 * k}`, { w: 4 }) + shape(`M${x - 42 * k} ${y - 70 * k}C${x - 52 * k} ${y - 120 * k} ${x - 6 * k} ${y - 150 * k} ${x + 22 * k} ${y - 128 * k}C${x + 56 * k} ${y - 120 * k} ${x + 54 * k} ${y - 66 * k} ${x + 18 * k} ${y - 58 * k}C${x - 4 * k} ${y - 52 * k} ${x - 36 * k} ${y - 56 * k} ${x - 42 * k} ${y - 70 * k}Z`, c) }
export function house(x, y, w = 130, h = 100, c = P.cream, roof = P.red) { return shape(rr(x, y - h, w, h, 3), c) + shape(`M${x - 12} ${y - h + 4}L${x + w / 2} ${y - h - 48}L${x + w + 12} ${y - h + 4}Z`, roof) + shape(rr(x + w * .56, y - 58, 30, 58, 3), P.wood, { w: 2 }) + shape(rr(x + 14, y - h + 24, 34, 28, 3), '#DCE8F6', { w: 2 }) }

/* single rough line with its own colours (for the map, which does not boil) */
export function line1(d, o = {}) {
  return `<path d="${tidy(paths(G.path(d, { roughness: o.r ?? .9, bowing: o.b ?? .8, stroke: INK, strokeWidth: o.w ?? 2.4, seed: o.seed ?? (SEED += 3), disableMultiStroke: true, preserveVertices: true })))}" fill="none" stroke="${o.col ?? INK}" stroke-width="${o.w ?? 2.4}" stroke-linecap="round" stroke-linejoin="round"${o.cls ? ` class="${o.cls}"` : ''}/>`;
}
export const shape1 = (d, c, o = {}) => (c ? `<path d="${d}" fill="${c}"${o.fcls ? ` class="${o.fcls}"` : ''} transform="translate(${o.dx ?? 2} ${o.dy ?? 1.6})"/>` : '') + line1(d, o);
