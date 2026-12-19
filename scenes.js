// The animated care scenes. Each one returns a complete SVG. build.js writes them to /a/scene-<name>.svg
import { P, person, lying, ink, shape, hatch, fill, circ, ell, rr, line, limb, floor, shadow, blob, bed, chair, table, plant, windowF, clock, sun, moon, star, heart, svgScene, resetSeed, kf, smooth, armTo, handW, rigPoint, stride, tx, stick, bundle, stairs, screen, monitorStand, ivStand, laptop, book, cup, steam, tree, house } from './art.js';

const W = 600, H = 420;
export const samples = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
/* a timeline: list of [time 0..1, value], eased between points */
export const tl = (pts) => (t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i], u = t1 > t0 ? smooth((t - t0) / (t1 - t0)) : 1; return v0 + (v1 - v0) * u } return pts.at(-1)[1] };
const anims = (o) => Object.entries(o).map(([c, d]) => `.${c}{animation:${c} ${d} infinite}`).join('');
/* arm keyframes that keep a hand on a moving target */
function follow(who, side, pts, bend = 1) { const a = pts.map(([x, y]) => armTo(who, side, x, y, bend)); return a }
const armKF = (n, a) => kf(n + '1', a.map(v => v[0]), -1) + kf(n + '2', a.map(v => v[1]), -1);

export const mir = (x, svg) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${svg}</g>`;
export const SCENES = {};
const S = (name, label, f) => { SCENES[name] = () => { resetSeed(name.length * 13 + name.charCodeAt(0)); const [body, css] = f(); return svgScene(W, H, body, css, label) }; SCENES[name].label = label };

/* ---- nurse checks a grandmother's blood pressure ---- */
S('nurse-bp', 'A nurse checks the blood pressure of an elderly woman in her armchair at home', () => {
  const FL = 326;
  const gm = { x: 178, y: 252, skin: P.skin[1], hair: { st: 'bun', c: P.grey2 }, top: { kind: 'kurta', c: P.mauve, len: 4, sleeve: 'long', shawl: P.red }, lap: 50, pants: P.cream, shoe: '#7A4E36', face: { glasses: true, bindi: true },
    lean: -6, pose: { lean: -6, head: 6, armB: [12, 48], armF: [62, 26], legB: [86, 86], legF: [90, 92] }, anim: { eyes: 'blink', chest: 'breathe', head: 'gmh' } };
  gm.onArm = { F: shape(rr(-12, 8, 24, 24, 6), P.navy, { w: 2 }) };
  const nurse = { x: 412, y: 194, dir: -1, lean: 14, skin: P.skin[2], hair: { st: 'pony' }, top: { kind: 'scrubs', c: P.scrub }, pants: P.scrub, shoe: P.white };
  const armF = armTo(nurse, 'F', 300, 232);
  const pump = samples(25, tl([[0, 0], [.06, 14], [.12, 0], [.18, 14], [.24, 0], [.30, 14], [.36, 0], [1, 0]]));
  nurse.pose = { lean: 14, head: 18, armF, armB: [4, 16], legB: [-4, 4], legF: [6, 8] };
  nurse.anim = { foreF: 'pump', head: 'nh', eyes: 'blink' };
  nurse.chestExtra = ink('M-10 -90Q-22 -60 -6 -50M10 -90Q20 -66 6 -52', { w: 1.8 }) + shape(circ(0, -48, 5), P.steel, { w: 1.6 });
  nurse.hold = { F: shape(ell(0, 4, 9, 12), '#3C3C3C', { w: 1.9 }) };
  const [bx, by] = handW(nurse, 'F', ...armF), cf = handW(gm, 'F', 62, -999).map(Number); // cuff sits on the upper arm
  const sh = rigPoint(gm, 12, -82), cu = [sh[0] + 20 * Math.sin((62 + 6) * Math.PI / 180), sh[1] + 20 * Math.cos((62 + 6) * Math.PI / 180)];
  const dial = `<g transform="translate(286 240)">${shape(circ(0, 0, 19), P.white, { w: 2.2 })}${ink('M-12 7l3 -2M-15 -2h4M-10 -11l3 3M0 -15v4M10 -11l-3 3M15 -2h-4', { w: 1.4 })}<g class="nd">${ink('M0 0L0 -13', { w: 2.2 })}</g><circle r="2.4" fill="${P.red}"/></g>`;
  const tubes = ink(`M${cu[0]} ${cu[1] + 10}Q${cu[0] + 10} ${by + 50} ${bx} ${by + 12}M${cu[0] + 4} ${cu[1] + 12}Q260 290 280 258`, { w: 2, seed: 4 });
  const needle = samples(25, tl([[0, -110], [.06, -76], [.12, -72], [.18, -30], [.24, -26], [.30, 26], [.36, 22], [.9, -110], [1, -110]]));
  const css = anims({ pump: '5.2s', nd: '5.2s', gmh: '7s ease-in-out', nh: '5.2s ease-in-out' }) + kf('pump', pump, -1)
    + `@keyframes nd{${needle.map((v, i) => `${(i * 100 / 24).toFixed(1)}%{transform:rotate(${v.toFixed(0)}deg)}`).join('')}}`
    + `@keyframes gmh{0%,100%{transform:rotate(0)}40%,60%{transform:rotate(5deg)}}@keyframes nh{0%,30%{transform:rotate(0)}40%,80%{transform:rotate(-12deg)}92%,100%{transform:rotate(0)}}`;
  return [blob(300, 214, 275, 170, P.mint) + windowF(54, 54, 116, 100, { inner: sun(84, 84, 13) }) + clock(526, 80) + floor(FL)
    + plant(552, FL, .95) + shadow(200, FL + 3, 70) + shadow(420, FL + 3, 46) + chair(170, 262, P.green)
    + table(262, 268, 76, P.wood, 46) + dial + cup(320, 268) + person(gm) + tubes + person(nurse), css];
});

/* ---- physio bends a patient's knee in bed ---- */
S('physio-knee', 'A physiotherapist gently bends a patient’s knee while the patient lies in bed at home', () => {
  const FL = 352, MAT = 250, hipX = 300, hipY = MAT - 16;
  const hip = samples(25, tl([[0, 8], [.38, 76], [.55, 76], [.92, 8], [1, 8]])), knee = samples(25, tl([[0, 10], [.38, 104], [.55, 104], [.92, 10], [1, 10]]));
  const toW = (lx, ly) => [hipX + ly, hipY - lx];
  const kneeL = h => [9 + 64 * Math.sin(h * Math.PI / 180), -1 + 64 * Math.cos(h * Math.PI / 180)];
  const ankleL = (h, k) => { const [kx, ky] = kneeL(h), a = (h - k) * Math.PI / 180; return [kx + 58 * Math.sin(a), ky + 58 * Math.cos(a)] };
  const pt = { x: hipX, y: hipY, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.yellow }, pants: P.navy, shoe: P.skin[2], face: { mouth: 'calm' },
    pose: { head: -14, armB: [-4, 4], armF: [-8, 6], legB: [2, 2], legF: [hip[0], knee[0]] }, anim: { legF: 'ph', shinF: 'pk', eyes: 'blink', chest: 'breathe' } };
  const physio = { x: 470, y: 214, dir: -1, lean: 30, skin: P.skin[1], hair: { st: 'bun' }, top: { kind: 'coat', c: P.white, len: 58, sleeve: 'long' }, pants: P.navy, shoe: '#2B2B2B', face: { bindi: true } };
  const aF = follow(physio, 'F', hip.map((h, i) => { const p = toW(...ankleL(h, knee[i])); return [p[0] + 6, p[1] + 2] }));
  const aB = follow(physio, 'B', hip.map((h, i) => { const p = toW(...kneeL(h)); return [p[0] + 4, p[1] - 8] }));
  physio.pose = { lean: 30, head: 14, armF: aF[0], armB: aB[0], legB: [-8, 6], legF: [10, 8] };
  physio.anim = { armF: 'pa1', foreF: 'pa2', armB: 'pb1', foreB: 'pb2', eyes: 'blink', head: 'phh' };
  const css = anims({ ph: '6.4s linear', pk: '6.4s linear', pa1: '6.4s linear', pa2: '6.4s linear', pb1: '6.4s linear', pb2: '6.4s linear', phh: '6.4s ease-in-out' })
    + kf('ph', hip, -1) + kf('pk', knee, 1) + armKF('pa', aF) + armKF('pb', aB) + `@keyframes phh{0%,100%{transform:rotate(0)}40%,55%{transform:rotate(-8deg)}}`;
  return [blob(300, 220, 280, 170, '#F4E7B8') + windowF(420, 48, 110, 92, { curtain: P.sage }) + floor(FL) + plant(70, FL, .9)
    + shadow(300, FL + 3, 190) + bed(120, MAT, 330, { frame: P.woodD }) + `<g transform="rotate(-90 ${hipX} ${hipY})">${person(pt)}</g>` + person(physio), css];
});

/* ---- attendant walks with a grandfather ---- */
S('elder-walk', 'A care attendant walks with an elderly man who uses a walking stick', () => {
  const FL = 352, N = 25, D = '1.7s';
  const g = samples(N, t => stride(t, 13, 26)), g2 = samples(N, t => stride(t + .5, 13, 26));
  const bg = (o) => `<g transform="translate(${o} 0)">${tree(70, FL - 4, .9)}${tree(300, FL - 6, 1.1, P.green)}${tree(520, FL - 4, .8)}${ink(`M10 ${FL + 22}h40M150 ${FL + 30}h60M330 ${FL + 20}h50M470 ${FL + 28}h70`, { w: 1.6 })}${shape(rr(400, FL - 40, 70, 10, 3), P.wood, { w: 2 })}${ink(`M408 ${FL - 30}v30M462 ${FL - 30}v30`, { w: 2.4 })}</g>`;
  const at = { x: 262, y: 216, s: .96, skin: P.skin[1], hair: { st: 'braid' }, top: { kind: 'kurta', c: P.green, len: 40, sleeve: 'long', dupatta: P.yellow }, pants: P.cream, shoe: '#6B3F2A', face: { bindi: true },
    lean: 4, anim: { legF: 'aw1', shinF: 'aw2', legB: 'aw3', shinB: 'aw4', body: 'abob', head: 'ah', eyes: 'blink' } };
  const gp = { x: 330, y: 220, skin: P.skin[2], hair: { st: 'turban', c: P.saffron }, top: { kind: 'vest', c: P.cream, len: 44, sleeve: 'long', vest: P.woodD }, pants: P.white, shoe: '#4A2E1E', face: { beard: true, glasses: true },
    lean: 8, anim: { legF: 'gw1', shinF: 'gw2', legB: 'gw3', shinB: 'gw4', body: 'gbob', eyes: 'blink', foreF: 'gst' } };
  at.pose = { lean: 4, head: -4, armF: armTo(at, 'F', 334, 168), armB: [-10, 10], legF: [g[0].hipF, g[0].kneeF], legB: [g[0].hipB, g[0].kneeB] };
  gp.pose = { lean: 8, head: 4, armF: [22, 34], armB: [-8, 14], legF: [g2[0].hipF, g2[0].kneeF], legB: [g2[0].hipB, g2[0].kneeB] };
  gp.hold = { F: `<g transform="rotate(48)">${stick(104)}</g>` };
  const css = anims({ bgm: '9s linear', aw1: D + ' linear', aw2: D + ' linear', aw3: D + ' linear', aw4: D + ' linear', gw1: D + ' linear', gw2: D + ' linear', gw3: D + ' linear', gw4: D + ' linear', abob: D + ' linear', gbob: D + ' linear', gst: D + ' ease-in-out', ah: '6s ease-in-out' })
    + kf('aw1', g.map(v => v.hipF), -1) + kf('aw2', g.map(v => v.kneeF), 1) + kf('aw3', g.map(v => v.hipB), -1) + kf('aw4', g.map(v => v.kneeB), 1)
    + kf('gw1', g2.map(v => v.hipF), -1) + kf('gw2', g2.map(v => v.kneeF), 1) + kf('gw3', g2.map(v => v.hipB), -1) + kf('gw4', g2.map(v => v.kneeB), 1)
    + tx('abob', g.map(v => v.bob)) + tx('gbob', g2.map(v => v.bob)) + `@keyframes bgm{to{transform:translateX(-600px)}}@keyframes gst{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}@keyframes ah{0%,60%,100%{transform:rotate(0)}70%,90%{transform:rotate(8deg)}}`;
  return [blob(300, 200, 290, 160, '#DCEBDD') + sun(500, 70, 16) + `<g class="bgm">${bg(0)}${bg(600)}</g>` + floor(FL, 0, 600) + shadow(290, FL + 3, 110) + person(at) + person(gp), css];
});

/* ---- attendant feeds a patient sitting up in bed ---- */
S('feed', 'A patient attendant feeds an elderly man sitting up in bed', () => {
  const FL = 346, MAT = 262;
  const pt = { x: 140, y: MAT, skin: P.skin[2], hair: { st: 'grey' }, top: { kind: 'shirt', c: P.sky, sleeve: 'long' }, face: { mouth: 'calm' }, noLegs: true, lean: 8,
    pose: { lean: 8, head: 6, armB: [30, 70], armF: [34, 72] }, anim: { eyes: 'blink', head: 'ph' } };
  pt.headwear = `<g class="mo"><ellipse cx="11" cy="13" rx="4" ry="3.6" fill="${P.ink}"/></g>`;
  const at = { x: 300, y: MAT - 4, dir: -1, lean: 20, skin: P.skin[1], hair: { st: 'braid' }, top: { kind: 'kurta', c: P.green, len: 4, sleeve: 'long', dupatta: P.yellow }, lap: 52, pants: P.cream, shoe: '#6B3F2A', face: { bindi: true } };
  const bowl = [236, 236], mouth = [172, 150];
  const path = samples(25, tl([[0, 0], [.25, 0], [.45, 1], [.62, 1], [.82, 0], [1, 0]])).map(u => [bowl[0] + (mouth[0] - bowl[0]) * u, bowl[1] + (mouth[1] - bowl[1]) * u - 26 * Math.sin(u * Math.PI)]);
  const aF = follow(at, 'F', path);
  at.pose = { lean: 20, head: 8, armF: aF[0], armB: [44, 70], legB: [84, 84], legF: [92, 96] };
  at.anim = { armF: 'fa1', foreF: 'fa2', eyes: 'blink' };
  at.hold = { F: `<g transform="rotate(70)">${ink('M0 0L0 -26', { w: 2.4 })}${shape(ell(0, -30, 6, 4), P.steel, { w: 1.6 })}</g>` };
  const css = anims({ fa1: '5s linear', fa2: '5s linear', mo: '5s', ph: '5s ease-in-out' }) + armKF('fa', aF)
    + `.mo{transform-box:fill-box;transform-origin:center}@keyframes mo{0%,36%{transform:scale(.2)}44%,62%{transform:scale(1)}70%,100%{transform:scale(.2)}}@keyframes ph{0%,30%,100%{transform:rotate(0)}44%,62%{transform:rotate(6deg)}}`;
  const blanket = shape(`M150 240Q200 222 250 232Q320 220 360 236L364 ${MAT + 8}L146 ${MAT + 10}Z`, P.yellow) + hatch(`M160 252L360 250L360 ${MAT + 6}L160 ${MAT + 8}Z`, '#0000002a');
  const tray = shape(rr(200, 236, 74, 10, 3), P.wood, { w: 2 }) + shape(`M222 236q14 12 28 0z`, P.white, { w: 1.8 });
  return [blob(300, 210, 280, 170, P.mint) + windowF(410, 50, 110, 92, { inner: sun(440, 80, 12) }) + floor(FL) + plant(560, FL, .85) + shadow(220, FL + 3, 170)
    + bed(60, MAT, 320, { frame: P.woodD }) + shape(`M76 ${MAT}Q60 180 96 170Q130 166 132 ${MAT}Z`, P.white, { w: 2 }) + person(pt) + blanket + tray + person(at), css];
});

/* ---- day and night beside the bed: live-in care ---- */
S('day-night', 'A live-in carer sits beside a sleeping patient while the window turns from day to night', () => {
  const FL = 350, MAT = 262;
  const cg = { x: 452, y: 254, dir: -1, lean: 6, skin: P.skin[2], hair: { st: 'bun' }, top: { kind: 'kurta', c: P.blue, len: 4, sleeve: 'long', dupatta: P.yellow }, lap: 52, pants: P.cream, shoe: '#6B3F2A', face: { bindi: true },
    pose: { lean: 6, head: 16, armF: [56, 70], armB: [50, 76], legB: [86, 86], legF: [92, 94] }, anim: { head: 'cgh', eyes: 'blink' } };
  cg.hold = { F: `<g transform="rotate(-30) translate(6 -4)">${book({ c: P.red })}</g>` };
  const sky = `<clipPath id="wc"><rect x="322" y="58" width="128" height="106" rx="4"/></clipPath><g clip-path="url(#wc)"><rect class="sky" x="322" y="58" width="128" height="106"/><g class="orb" style="transform-origin:386px 210px">${sun(386, 92, 14)}<g transform="rotate(180 386 210)">${moon(386, 92, 13)}${star(360, 110)}${star(420, 120)}</g></g></g>`;
  const css = anims({ sky: '14s linear', orb: '14s linear', dim: '14s ease-in-out', glow: '14s ease-in-out', cgh: '14s ease-in-out' })
    + `@keyframes sky{0%{fill:#CFE3F7}30%{fill:#CFE3F7}40%{fill:#F2B776}50%,80%{fill:#1F2E5A}92%{fill:#F5C99A}100%{fill:#CFE3F7}}@keyframes orb{to{transform:rotate(360deg)}}
@keyframes dim{0%,32%,96%,100%{opacity:0}50%,82%{opacity:.22}}@keyframes glow{0%,36%,94%,100%{opacity:0}48%,84%{opacity:.85}}@keyframes cgh{0%,44%{transform:rotate(0)}52%,76%{transform:rotate(-14deg)}86%,100%{transform:rotate(0)}}`;
  return [blob(300, 214, 280, 168, '#E4E9F3') + shape(rr(322, 58, 128, 106, 4), 'none') + sky + windowF(322, 58, 128, 106, { sky: 'none', curtain: P.sage })
    + floor(FL) + shadow(190, FL + 3, 150) + bed(40, MAT, 280, { frame: P.woodD })
    + lying({ x: 82, y: MAT - 14, len: 220, skin: P.skin[1], hair: { st: 'grey' }, anim: { chest: 'breathe' }, blanket: P.sky })
    + `<g class="glow" opacity="0">${fill(circ(520, 198, 62), '#FFD97A', { dx: 0, dy: 0, op: .55 })}</g>` + table(486, 262, 64, P.wood, 76) + shape('M506 262l6 -34h20l6 34z', P.yellow, { w: 2 }) + ink('M522 228v-22', { w: 2 })
    + chair(462, 262, P.green) + person(cg) + `<rect class="dim" width="600" height="420" fill="#0E1A3D" opacity="0"/>`, css];
});

/* ---- ICU care at home ---- */
S('icu', 'A nurse checks the bedside monitor of a patient receiving ICU care at home', () => {
  const FL = 352, MAT = 262;
  const nurse = { x: 340, y: 214, skin: P.skin[1], hair: { st: 'bun' }, top: { kind: 'scrubs', c: P.blue }, pants: P.blue, shoe: P.white, lean: 6, face: { bindi: true } };
  const tap = samples(25, tl([[0, 0], [.2, 0], [.3, 1], [.5, 1], [.6, 0], [1, 0]])).map(u => [452 - 6 * u, 138 + 10 * u]);
  const aF = follow(nurse, 'F', tap);
  nurse.pose = { lean: 6, head: -10, armF: aF[0], armB: [14, 30], legB: [-3, 3], legF: [4, 5] }; nurse.anim = { armF: 'na1', foreF: 'na2', eyes: 'blink', head: 'nh' };
  const ecg = 'M0 40h18l6 -6l6 6h10l5 -30l7 52l6 -22h20l8 -8l8 8h26', beat = `<clipPath id="sc"><rect x="440" y="98" width="112" height="72" rx="4"/></clipPath><g clip-path="url(#sc)"><g class="ecg">${[0, 120, 240].map(o => `<g transform="translate(${436 + o} 96)">${ink(ecg, { w: 2.2, col: '#7CF0A8' })}</g>`).join('')}</g></g>`;
  const css = anims({ na1: '6s linear', na2: '6s linear', ecg: '2.4s linear', drop: '1.8s ease-in', nh: '6s ease-in-out' }) + armKF('na', aF)
    + `@keyframes ecg{to{transform:translateX(-120px)}}@keyframes drop{0%{transform:translateY(0);opacity:0}20%{opacity:1}80%{transform:translateY(12px);opacity:1}100%{transform:translateY(14px);opacity:0}}@keyframes nh{0%,20%,70%,100%{transform:rotate(0)}30%,55%{transform:rotate(-6deg)}}`;
  return [blob(300, 214, 280, 170, '#DCE6F4') + floor(FL) + shadow(260, FL + 3, 200) + ivStand(96, 70, 280) + `<circle class="drop" cx="85" cy="130" r="3" fill="#8BC4E8"/>` + ink('M85 144Q110 210 150 232', { w: 1.6 })
    + person(nurse) + bed(80, MAT, 330, { frame: P.steel }) + lying({ x: 122, y: MAT - 14, len: 270, skin: P.skin[2], hair: { st: 'short', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.sky })
    + ink('M138 230Q160 250 200 248', { w: 1.6 }) + monitorStand(496, 178, 172) + screen(436, 94, 120, 80) + beat + `<circle cx="540" cy="108" r="3" fill="${P.red}"/>`, css];
});

/* ---- turning and settling a bed-bound patient ---- */
S('tuck', 'A nurse settles a bed-bound patient and smooths the blanket', () => {
  const FL = 350, MAT = 262;
  const n = { x: 300, y: 212, skin: P.skin[2], hair: { st: 'pony' }, top: { kind: 'scrubs', c: P.scrub }, pants: P.scrub, shoe: P.white, lean: 22 };
  const pF = samples(25, t => [300 + 60 * Math.sin(t * 2 * Math.PI), 236 + 4 * Math.cos(t * 4 * Math.PI)]), pB = samples(25, t => [236 + 40 * Math.sin(t * 2 * Math.PI + .6), 232]);
  const aF = follow(n, 'F', pF), aB = follow(n, 'B', pB);
  n.pose = { lean: 22, head: 10, armF: aF[0], armB: aB[0], legB: [-4, 4], legF: [6, 6] }; n.anim = { armF: 'ta1', foreF: 'ta2', armB: 'tb1', foreB: 'tb2', eyes: 'blink' };
  const css = anims({ ta1: '4.8s linear', ta2: '4.8s linear', tb1: '4.8s linear', tb2: '4.8s linear' }) + armKF('ta', aF) + armKF('tb', aB);
  return [blob(300, 214, 280, 170, P.mint) + clock(520, 80) + floor(FL) + shadow(260, FL + 3, 190) + person(n) + bed(70, MAT, 340, { frame: P.woodD })
    + lying({ x: 112, y: MAT - 14, len: 280, skin: P.skin[0], hair: { st: 'grey' }, face: { eyes: 'open' }, anim: { eyes: 'blink', chest: 'breathe' }, blanket: P.yellow }) + plant(560, FL, .9), css];
});

/* ---- palliative care: holding a hand ---- */
S('hold-hand', 'A daughter holds her elderly mother’s hand beside the bed, with a carer nearby', () => {
  const FL = 350, MAT = 264;
  const d = { x: 360, y: 256, dir: -1, lean: 18, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.red, len: 4, sleeve: 'long', dupatta: P.sand }, lap: 52, pants: P.cream, shoe: '#6B3F2A', face: { bindi: true, mouth: 'calm' } };
  const hand = [286, 240];
  d.pose = { lean: 18, head: 14, armF: armTo(d, 'F', ...hand), armB: [40, 60], legB: [86, 86], legF: [92, 94] }; d.anim = { foreF: 'stroke', eyes: 'blink', head: 'dh' };
  const css = anims({ stroke: '3.2s ease-in-out', glow2: '5s ease-in-out', dh: '8s ease-in-out' }) + `@keyframes stroke{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg)}}@keyframes glow2{0%,100%{opacity:.5}50%{opacity:.85}}@keyframes dh{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}`;
  return [blob(300, 214, 280, 170, '#F3E3C4') + `<g class="glow2">${fill(circ(106, 206, 46), '#FFE3A3', { dx: 0, dy: 0, op: .7 })}</g>` + shape(rr(440, 70, 80, 64, 3), P.cream) + `<g transform="translate(480 104) scale(.42)">${heart(0, 0, 3, P.rose)}</g>`
    + floor(FL) + shadow(230, FL + 3, 170) + table(70, 230, 70, P.wood, 108) + shape('M88 230l6 -36h24l6 36z', P.yellow, { w: 2 }) + bed(130, MAT, 230, { frame: P.woodD })
    + lying({ x: 172, y: MAT - 14, len: 170, skin: P.skin[0], hair: { st: 'grey' }, anim: { chest: 'breathe' }, blanket: P.lilac, onBlanket: shape(ell(116, -2, 16, 9), P.skin[0], { w: 1.8 }) })
    + chair(368, 264, P.green) + person(d), css];
});

/* ---- mother and newborn ---- */
S('baby', 'A nurse rocks a newborn baby while the mother rests in bed', () => {
  const FL = 350, MAT = 262;
  const mom = { x: 150, y: MAT, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.rose, sleeve: 'long' }, noLegs: true, lean: -2, face: { bindi: true },
    pose: { lean: -2, head: 10, armB: [10, 60], armF: [20, 80] }, anim: { eyes: 'blink', head: 'mh' } };
  const nurse = { x: 392, y: 212, dir: -1, lean: 4, skin: P.skin[2], hair: { st: 'bun' }, top: { kind: 'scrubs', c: P.scrub }, pants: P.scrub, shoe: P.white,
    pose: { lean: 4, head: 24, armF: [28, 100], armB: [34, 96], legB: [-4, 4], legF: [5, 6] }, anim: { torso: 'rock', eyes: 'blink' } };
  nurse.chestExtra = `<g transform="translate(16 -34) rotate(-14)">${bundle()}</g>`;
  const css = anims({ rock: '3s ease-in-out', mh: '6s ease-in-out', hp: '6s ease-out' }) + `@keyframes rock{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}@keyframes mh{0%,100%{transform:rotate(0)}50%{transform:rotate(7deg)}}
.hp{transform-box:fill-box;transform-origin:center}@keyframes hp{0%,60%{opacity:0;transform:translateY(10px) scale(.6)}70%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-26px)}}`;
  const blanket = shape(`M158 240Q220 222 280 236L286 ${MAT + 8}L156 ${MAT + 10}Z`, P.sky) + hatch(`M166 252L282 250L284 ${MAT + 6}L166 ${MAT + 8}Z`, '#0000002a');
  return [blob(300, 214, 280, 170, '#F6E2E2') + windowF(440, 50, 104, 88, { curtain: P.pink, inner: sun(466, 80, 12) }) + floor(FL) + shadow(240, FL + 3, 190)
    + bed(70, MAT, 230, { frame: P.woodD }) + shape(`M86 ${MAT}Q70 180 106 170Q140 166 142 ${MAT}Z`, P.white, { w: 2 }) + person(mom) + blanket + person(nurse) + `<g class="hp">${heart(352, 132, .8, P.rose)}</g>`, css];
});

const cards = `<g transform="rotate(150)">${[-14, 0, 14].map((a, i) => `<g transform="rotate(${a}) translate(-7 -26)">${shape(rr(0, 0, 14, 20, 2), [P.white, P.cream, P.white][i], { w: 1.4 })}</g>`).join('')}</g>`;

/* ---- assisted living: tea and cards ---- */
S('assisted', 'Two elderly residents play cards while a carer brings tea', () => {
  const FL = 350;
  const gm = { x: 176, y: 256, skin: P.skin[0], hair: { st: 'bun', c: P.grey2 }, top: { kind: 'kurta', c: P.lilac, len: 4, sleeve: 'long', shawl: P.sage }, lap: 50, pants: P.cream, shoe: '#6B3F2A', face: { glasses: true, bindi: true },
    lean: 4, pose: { lean: 4, head: 2, armF: [46, 84], armB: [40, 70], legB: [86, 86], legF: [90, 92] }, anim: { head: 'l1', eyes: 'blink' } };
  gm.hold = { F: cards };
  const gp = { x: 424, y: 256, dir: -1, skin: P.skin[2], hair: { st: 'grey' }, top: { kind: 'vest', c: P.white, len: 4, sleeve: 'long', vest: P.navy }, lap: 50, pants: P.woodD, shoe: '#3A2E28', face: { beard: true, beardC: P.grey2 },
    lean: 4, pose: { lean: 4, head: 2, armF: [46, 84], armB: [40, 70], legB: [86, 86], legF: [90, 92] }, anim: { head: 'l2', eyes: 'blink' } };
  gp.hold = { F: cards };
  const cg = { x: 300, y: 190, s: .94, skin: P.skin[1], hair: { st: 'pony' }, top: { kind: 'scrubs', c: P.scrub }, pants: P.scrub, shoe: P.white, pose: { lean: 0, head: 6, armF: [30, 84], armB: [26, 88], legB: [-2, 2], legF: [3, 4] }, anim: { eyes: 'blink', head: 'l3' } };
  cg.chestExtra = shape(rr(-20, -30, 56, 8, 3), P.wood, { w: 2 }) + `<g transform="translate(4 -30)">${shape('M-8 0q-2 -22 12 -22q14 0 12 22z', P.white, { w: 1.8 })}${ink('M16 -12q10 -4 12 -12', { w: 1.8 })}</g>`;
  const css = anims({ l1: '3.4s ease-in-out', l2: '3.4s ease-in-out', l3: '6s ease-in-out', stm: '2.6s ease-out' }) + `@keyframes l1{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}30%{transform:rotate(-3deg)}40%{transform:rotate(-7deg)}}@keyframes l2{0%,40%,100%{transform:rotate(0)}60%{transform:rotate(-8deg)}70%{transform:rotate(-3deg)}80%{transform:rotate(-8deg)}}@keyframes l3{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.stm{animation-delay:var(--d,0s)}@keyframes stm{0%{opacity:0;transform:translateY(6px)}30%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}`;
  return [blob(300, 210, 285, 168, '#E7E2F2') + windowF(60, 50, 104, 88, { inner: sun(90, 80, 12), curtain: P.yellow }) + clock(530, 80) + floor(FL) + shadow(300, FL + 3, 220) + person(cg)
    + table(214, 262, 172, P.wood, 76) + cup(256, 262) + steam(256, 238) + cup(344, 262, P.yellow) + `<g style="--d:-1.3s">${steam(344, 238)}</g>`
    + chair(168, 266, P.green) + person(gm) + mir(430, chair(430, 266, P.red)) + person(gp), css];
});

/* ---- helping up the stairs (the stairs move, so the climb never ends) ---- */
S('stairs', 'A carer helps an elderly woman climb the stairs, one step at a time', () => {
  const FL = 392, X0 = 262, SW = 66, SH = 38, N = 25, D = '2.8s';
  const top = x => FL - (Math.floor((x - X0) / SW) + 1) * SH;
  let st = '', posts = '';
  for (let i = -5; i < 9; i++) { const x = X0 + i * SW, y = FL - (i + 1) * SH; st += `M${x} ${y + SH}V${y}H${x + SW}`; posts += `M${x + SW / 2} ${y}v-92` }
  const railD = `M${X0 - 5 * SW + SW / 2} ${FL + 4 * SH - 92}L${X0 + 9 * SW + SW / 2} ${FL - 10 * SH - 92}`;
  const stairsG = `<g class="clb">${fill(`M${X0 - 5 * SW} ${FL + 6 * SH}` + st.replace(/^M/, 'L') + `L${X0 + 9 * SW} ${FL + 6 * SH}Z`, P.sand, { dx: 0, dy: 0 })}${ink(st, { w: 2.2 })}${ink(posts, { w: 2 })}${ink(railD, { w: 3.6 })}</g>`;
  const climb = (t, ph) => { const u = (t + ph) % 1, up = Math.sin(Math.PI * Math.min(1, u * 2)); return u < .5 ? [10 + 44 * up, 6 + 70 * up] : [10 - 14 * (u - .5) * 2, 6] };
  const lf = samples(N, t => climb(t, 0)), lb = samples(N, t => climb(t, .5));
  const ex = 392, cx = 318;
  const el = { x: ex, y: top(ex) - 128, skin: P.skin[1], hair: { st: 'bun', c: P.grey2 }, top: { kind: 'kurta', c: P.mauve, len: 30, sleeve: 'long', shawl: P.saffron }, pants: P.cream, shoe: '#6B3F2A', face: { glasses: true, bindi: true },
    lean: 12, anim: { legF: 'e1', shinF: 'e2', legB: 'e3', shinB: 'e4', body: 'eb', eyes: 'blink' } };
  el.pose = { lean: 12, head: -8, armF: armTo(el, 'F', ex + 40, top(ex) - 196), armB: [-6, 20], legF: lf[0], legB: lb[0] };
  const cg = { x: cx, y: top(cx) - 128, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.green, sleeve: 'short' }, pants: P.navy, shoe: '#2B2B2B', lean: 14, anim: { legF: 'c1', shinF: 'c2', legB: 'c3', shinB: 'c4', body: 'cb', eyes: 'blink' } };
  cg.pose = { lean: 14, head: 6, armF: armTo(cg, 'F', ex - 14, top(ex) - 196), armB: [20, 30], legF: lb[0], legB: lf[0] };
  const bob = samples(N, t => -5 * Math.sin(t * 2 * Math.PI) ** 2);
  const css = anims({ clb: D + ' linear', e1: D + ' linear', e2: D + ' linear', e3: D + ' linear', e4: D + ' linear', c1: D + ' linear', c2: D + ' linear', c3: D + ' linear', c4: D + ' linear', eb: D + ' linear', cb: D + ' linear' })
    + `@keyframes clb{from{transform:translate(0,0)}to{transform:translate(${-SW}px,${SH}px)}}` + kf('e1', lf.map(v => v[0]), -1) + kf('e2', lf.map(v => v[1]), 1) + kf('e3', lb.map(v => v[0]), -1) + kf('e4', lb.map(v => v[1]), 1)
    + kf('c1', lb.map(v => v[0]), -1) + kf('c2', lb.map(v => v[1]), 1) + kf('c3', lf.map(v => v[0]), -1) + kf('c4', lf.map(v => v[1]), 1) + tx('eb', bob) + tx('cb', bob);
  return [blob(300, 200, 285, 170, '#F2E6CF') + shape(rr(70, 70, 76, 60, 3), P.cream) + `<g transform="translate(108 100) scale(.4)">${heart(0, 0, 3, P.rose)}</g>` + stairsG + person(cg) + person(el), css];
});

/* ---- doctor visit ---- */
S('doctor', 'A doctor listens to an elderly man’s chest with a stethoscope at home', () => {
  const FL = 340;
  const pt = { x: 186, y: 262, skin: P.skin[2], hair: { st: 'grey' }, top: { kind: 'kurta', c: P.white, len: 4, sleeve: 'long' }, lap: 50, pants: P.navy, shoe: '#3A2E28', face: { glasses: true, mouth: 'calm' },
    lean: -4, pose: { lean: -4, head: -6, armF: [16, 40], armB: [14, 44], legB: [86, 86], legF: [90, 92] }, anim: { chest: 'deep', eyes: 'blink', head: 'ph2' } };
  const doc = { x: 392, y: 204, dir: -1, lean: 16, skin: P.skin[1], hair: { st: 'short' }, top: { kind: 'coat', c: P.white, len: 60, sleeve: 'long' }, pants: P.navy, shoe: '#2B2B2B', face: { glasses: true } };
  const pts = samples(25, tl([[0, 0], [.45, 0], [.55, 1], [1, 1]])).map(u => [212 + 4 * u, 196 + 22 * u]);
  const aF = follow(doc, 'F', pts);
  doc.pose = { lean: 16, head: 10, armF: aF[0], armB: [10, 22], legB: [-4, 4], legF: [6, 6] }; doc.anim = { armF: 'da1', foreF: 'da2', eyes: 'blink' };
  doc.hold = { F: shape(circ(0, 4, 6), P.steel, { w: 1.8 }) };
  doc.headwear = ink('M-8 2Q-14 26 -2 40', { w: 1.8 }) + ink('M-6 8L-10 4', { w: 2 });
  const [hx, hy] = handW(doc, 'F', ...aF[0]);
  const css = anims({ da1: '6s linear', da2: '6s linear', ph2: '6s ease-in-out', lub: '1s ease-out' }) + armKF('da', aF)
    + `.deep{transform-box:fill-box;transform-origin:50% 100%;animation:deep 3s ease-in-out infinite}@keyframes deep{0%,100%{transform:none}50%{transform:scale(1.03,1.05)}}@keyframes ph2{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(-8deg)}}
.lub{transform-box:fill-box;transform-origin:left center}@keyframes lub{0%{opacity:0;transform:scale(.6)}30%{opacity:1}100%{opacity:0;transform:scale(1.3)}}`;
  return [blob(300, 210, 280, 168, P.mint) + windowF(450, 48, 104, 88, { curtain: P.sage, inner: sun(478, 76, 12) }) + floor(FL) + shadow(300, FL + 3, 190)
    + shape(`M470 ${FL}l4 -46h70l4 46z`, '#2B2B2B') + shape(rr(494, FL - 38, 22, 6, 2), P.red, { w: 1.4 }) + shape(rr(502, FL - 46, 6, 22, 2), P.red, { w: 1.4 }) + ink(`M488 ${FL - 46}q21 -20 42 0`, { w: 2.4 })
    + chair(178, 272, P.yellow) + person(pt) + person(doc) + ink(`M${hx} ${hy + 6}Q${hx + 40} ${hy + 50} 352 160`, { w: 1.8 })
    + `<g class="lub">${ink('M300 92q8 8 0 16M310 86q12 14 0 28', { w: 1.8 })}</g>`, css];
});

/* ---- walking again with a walker ---- */
S('walker', 'A physiotherapist walks behind a patient who is learning to walk again with a walker', () => {
  const FL = 352, N = 25, D = '2.2s';
  const g = samples(N, t => stride(t, 11, 30)), g2 = samples(N, t => stride(t + .5, 12, 24));
  const bg = o => `<g transform="translate(${o} 0)">${shape(rr(40, 90, 70, 54, 3), P.cream)}${shape(circ(75, 117, 12), P.yellow, { w: 1.6 })}${shape(rr(250, 70, 90, 70, 3), P.cream)}${ink('M262 126l20 -22l16 14l14 -20l16 28', { w: 1.6 })}${ink(`M430 ${FL}V120M430 120h60`, { w: 2 })}${ink(`M0 ${FL - 70}h600`, { w: 1.2, col: '#10261C55' })}</g>`;
  const pt = { x: 300, y: 220, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.yellow, sleeve: 'short' }, pants: P.navy, shoe: P.white, lean: 10, face: { mouth: 'calm' },
    pose: { lean: 10, head: -4, armF: [44, 20], armB: [44, 20], legF: [g[0].hipF, g[0].kneeF], legB: [g[0].hipB, g[0].kneeB] }, anim: { legF: 'w1', shinF: 'w2', legB: 'w3', shinB: 'w4', body: 'wb', eyes: 'blink' } };
  const ph = { x: 228, y: 216, skin: P.skin[1], hair: { st: 'bun' }, top: { kind: 'coat', c: P.white, len: 58, sleeve: 'long' }, pants: P.navy, shoe: '#2B2B2B', face: { bindi: true }, lean: 8,
    anim: { legF: 'v1', shinF: 'v2', legB: 'v3', shinB: 'v4', body: 'vb', eyes: 'blink' } };
  ph.pose = { lean: 8, head: 6, armF: armTo(ph, 'F', 286, 214), armB: [10, 20], legF: [g2[0].hipF, g2[0].kneeF], legB: [g2[0].hipB, g2[0].kneeB] };
  const walker = ink(`M346 ${FL}L356 196M398 ${FL}L392 196M340 196h66M352 250h44`, { w: 3.4 }) + shape(rr(332, 190, 24, 12, 5), P.grey, { w: 1.8 });
  const css = anims({ bgw: '14s linear', w1: D + ' linear', w2: D + ' linear', w3: D + ' linear', w4: D + ' linear', wb: D + ' linear', v1: D + ' linear', v2: D + ' linear', v3: D + ' linear', v4: D + ' linear', vb: D + ' linear' })
    + kf('w1', g.map(v => v.hipF), -1) + kf('w2', g.map(v => v.kneeF), 1) + kf('w3', g.map(v => v.hipB), -1) + kf('w4', g.map(v => v.kneeB), 1)
    + kf('v1', g2.map(v => v.hipF), -1) + kf('v2', g2.map(v => v.kneeF), 1) + kf('v3', g2.map(v => v.hipB), -1) + kf('v4', g2.map(v => v.kneeB), 1)
    + tx('wb', g.map(v => v.bob)) + tx('vb', g2.map(v => v.bob)) + `@keyframes bgw{to{transform:translateX(-600px)}}`;
  return [blob(300, 200, 290, 160, '#F4E7B8') + `<g class="bgw">${bg(0)}${bg(600)}</g>` + floor(FL, 0, 600) + shadow(310, FL + 3, 120) + person(ph) + person(pt) + walker, css];
});

/* ---- sports injury: straight leg raise ---- */
S('sports', 'A physiotherapist stretches an athlete’s leg on a treatment table', () => {
  const FL = 352, MAT = 252, hipX = 296, hipY = MAT - 16;
  const hip = samples(25, tl([[0, 4], [.4, 70], [.58, 70], [.92, 4], [1, 4]]));
  const toW = (lx, ly) => [hipX + ly, hipY - lx];
  const at = (h, d) => [9 + d * Math.sin(h * Math.PI / 180), -1 + d * Math.cos(h * Math.PI / 180)];
  const pt = { x: hipX, y: hipY, skin: P.skin[1], hair: { st: 'pony' }, top: { kind: 'shirt', c: P.saffron, sleeve: 'short' }, pants: '#2A2A33', shoe: P.white, face: { mouth: 'calm' },
    pose: { head: -14, armB: [-4, 4], armF: [-8, 6], legB: [2, 2], legF: [hip[0], 2] }, anim: { legF: 'sl', eyes: 'blink', chest: 'breathe' } };
  const ph = { x: 470, y: 214, dir: -1, lean: 26, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.navy, sleeve: 'short' }, pants: '#2A2A33', shoe: P.white };
  const aF = follow(ph, 'F', hip.map(h => { const p = toW(...at(h, 120)); return [p[0] + 6, p[1] - 2] })), aB = follow(ph, 'B', hip.map(h => { const p = toW(...at(h, 70)); return [p[0], p[1] - 10] }));
  ph.pose = { lean: 26, head: 12, armF: aF[0], armB: aB[0], legB: [-8, 6], legF: [10, 8] }; ph.anim = { armF: 'sa1', foreF: 'sa2', armB: 'sb1', foreB: 'sb2', eyes: 'blink' };
  const css = anims({ sl: '6s linear', sa1: '6s linear', sa2: '6s linear', sb1: '6s linear', sb2: '6s linear' }) + kf('sl', hip, -1) + armKF('sa', aF) + armKF('sb', aB);
  const ball = shape(circ(80, FL - 30, 30), P.yellow) + ink(`M54 ${FL - 44}q26 14 52 0M60 ${FL - 12}q20 -12 40 0`, { w: 1.8 });
  return [blob(300, 214, 280, 170, '#FBE3CC') + ball + shape(rr(470, 70, 70, 14, 6), P.steel) + ink('M486 77h38', { w: 6 }) + floor(FL) + shadow(300, FL + 3, 180)
    + bed(110, MAT, 340, { frame: P.steel }) + `<g transform="rotate(-90 ${hipX} ${hipY})">${person(pt)}</g>` + person(ph), css];
});

/* ---- online physiotherapy ---- */
S('online', 'A woman follows a physiotherapist on a video call, lifting her arm at home', () => {
  const FL = 350;
  const lift = samples(25, tl([[0, 4], [.4, 160], [.6, 160], [.95, 4], [1, 4]]));
  const w = { x: 200, y: 218, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'shirt', c: P.rose, sleeve: 'short' }, pants: P.navy, shoe: P.white, face: { bindi: true },
    pose: { lean: 0, head: -4, armF: [lift[0], 6], armB: [-4, 8], legB: [-4, 3], legF: [5, 4] }, anim: { armF: 'oa', eyes: 'blink' } };
  const mini = `<clipPath id="lc"><path d="M369 222h92l3 56h-98z"/></clipPath><g clip-path="url(#lc)">${fill('M366 220h100v60h-100z', '#EAF2EC', { dx: 0, dy: 0 })}<g transform="translate(416 270) scale(.34)">${shape('M-40 30Q-40 -30 0 -32Q40 -30 40 30Z', P.white)}${shape(circ(0, -64, 24), P.skin[2])}${shape('M-22 -70Q-24 -96 0 -94Q22 -96 22 -70Q10 -84 -22 -70Z', P.hair, { w: 2 })}<g class="ob" style="transform-origin:26px -22px">${shape(`M18 -22L22 -100Q30 -110 38 -100L34 -22Z`, P.white)}</g></g></g>`;
  const css = anims({ oa: '5s linear', ob: '5s linear' }) + kf('oa', lift, -1) + `@keyframes ob{${lift.map((v, i) => `${(i * 100 / 24).toFixed(1)}%{transform:rotate(${(-(v - 4) * 0 + 0).toFixed(0)}deg) scaleY(${(0.15 + 0.85 * (v - 4) / 156).toFixed(2)})}`).join('')}}`;
  return [blob(300, 214, 280, 168, '#F6E1E0') + shape(rr(470, 66, 76, 60, 3), P.cream) + ink('M480 116l18 -24l14 12l12 -18l14 30', { w: 1.6 }) + floor(FL) + shadow(220, FL + 3, 60) + shadow(420, FL + 3, 90)
    + table(352, 280, 140, P.wood, 58) + laptop(360, 280, 110, mini) + plant(560, FL, .8) + person(w), css];
});

/* ---------- tests at home ---------- */
const headW = (o, dx = 0, dy = 0) => rigPoint(o, 3 + dx, -124 + dy);
const wave = (w, amp, k, ph = 0) => 'M0 0' + Array.from({ length: Math.ceil(w / 6) }, (_, i) => `L${i * 6} ${(amp * Math.sin((i * 6) / k + ph) + amp * .4 * Math.sin((i * 6) / (k * .37) + ph * 2)).toFixed(1)}`).join('');

S('ecg', 'A technician records an ECG for a patient lying in bed at home', () => {
  const FL = 352, MAT = 262, lx = 110, ly = MAT - 14;
  const tech = { x: 330, y: 214, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.blue, sleeve: 'short' }, pants: P.navy, shoe: '#2B2B2B', lean: 8 };
  const taps = samples(25, tl([[0, 0], [.3, 0], [.36, 1], [.42, 0], [.48, 1], [.54, 0], [1, 0]])).map(u => [470, 222 + 5 * u]);
  const aF = follow(tech, 'F', taps); tech.pose = { lean: 8, head: 8, armF: aF[0], armB: [10, 24], legB: [-3, 3], legF: [4, 5] }; tech.anim = { armF: 'ea1', foreF: 'ea2', eyes: 'blink' };
  const e = [[lx + 58, ly - 22, P.red], [lx + 84, ly - 26, P.yellow], [lx + 74, ly - 8, P.green]];
  const leads = e.map(([x, y], i) => ink(`M${x} ${y}Q${300 + i * 20} ${ly + 70 - i * 10} 412 ${236 + i * 6}`, { w: 1.6, seed: 40 + i })).join('') + e.map(([x, y, c]) => shape(circ(x, y, 5), c, { w: 1.5 })).join('');
  const ecgL = 'M0 12h14l5 -5l5 5h8l4 -10l5 20l4 -10h18l7 -6l7 6h10';
  const strip = `<clipPath id="ps"><rect x="512" y="226" width="80" height="26"/></clipPath><g clip-path="url(#ps)">${fill('M512 226h80v26h-80z', P.white, { dx: 0, dy: 0 })}<g class="prt">${[0, 1, 2].map(i => `<g transform="translate(${392 + i * 85} 228)">${ink(ecgL, { w: 1.6, col: P.red })}</g>`).join('')}</g></g>` + ink('M512 226h80M512 252h80', { w: 1.2 });
  const css = anims({ ea1: '5s linear', ea2: '5s linear', prt: '2.6s linear' }) + armKF('ea', aF) + `@keyframes prt{from{transform:translateX(0)}to{transform:translateX(85px)}}`;
  return [blob(300, 214, 280, 170, '#E0E8F5') + floor(FL) + shadow(240, FL + 3, 190) + person(tech) + bed(70, MAT, 320, { frame: P.woodD })
    + lying({ x: lx, y: ly, len: 260, skin: P.skin[1], hair: { st: 'short', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.sky }) + leads
    + table(400, 262, 120, P.steel, 78) + shape(rr(408, 210, 104, 52, 6), P.white) + screen(418, 218, 44, 24) + `<g transform="translate(420 230)">${ink('M0 0h8l3 -6l4 12l3 -6h12', { w: 1.4, col: '#7CF0A8' })}</g>` + shape(circ(480, 240, 5), P.green, { w: 1.4 }) + shape(circ(496, 240, 5), P.red, { w: 1.4 }) + strip, css];
});

S('eeg', 'A patient wears an EEG cap while a technician watches the brain waves on a laptop', () => {
  const FL = 340;
  const pt = { x: 176, y: 252, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.yellow, len: 4, sleeve: 'long' }, lap: 50, pants: P.navy, shoe: '#6B3F2A', face: { bindi: true, mouth: 'calm' },
    lean: -6, pose: { lean: -6, head: 2, armB: [12, 48], armF: [20, 50], legB: [86, 86], legF: [90, 92] }, anim: { eyes: 'blink', chest: 'breathe' } };
  const dots = [[-14, -24], [0, -30], [14, -26], [-20, -10], [22, -12], [-6, -16], [8, -18]];
  pt.headwear = shape('M-25 -1Q-29 -33 2 -37Q29 -35 26 -3Q14 -13 2 -13Q-13 -13 -25 -1Z', P.navy, { w: 2 }) + dots.map(([x, y], i) => `<circle class="dt${i % 3}" cx="${x}" cy="${y}" r="3.4" fill="${[P.yellow, P.red, '#7CF0A8'][i % 3]}"/>`).join('');
  const [hx, hy] = headW(pt, -20, -10);
  const wires = [0, 1, 2].map(i => ink(`M${hx + i * 3} ${hy + 6}Q${hx - 40 + i * 6} ${hy + 120} 330 ${262 - i * 3}`, { w: 1.5, seed: 60 + i })).join('');
  const tech = { x: 520, y: 256, dir: -1, lean: 14, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.green, sleeve: 'short' }, pants: P.navy, shoe: '#2B2B2B', lap: false };
  tech.pose = { lean: 14, head: 12, armF: armTo(tech, 'F', 452, 268), armB: [30, 70], legB: [86, 86], legF: [90, 92] }; tech.anim = { eyes: 'blink', head: 'th' };
  const lines = `<clipPath id="lc2"><path d="M369 214h92l3 56h-98z"/></clipPath><g clip-path="url(#lc2)"><g class="ew">${[0, 1, 2, 3].map(i => `<g transform="translate(360 ${226 + i * 12})">${ink(wave(240, 3.6, 5 + i, i), { w: 1.3, col: [P.navy, P.red, P.green, P.blue][i] })}</g>`).join('')}</g></g>`;
  const css = anims({ ew: '3s linear', th: '6s ease-in-out', dt0: '1.4s', dt1: '1.4s', dt2: '1.4s' }) + `@keyframes ew{to{transform:translateX(-120px)}}@keyframes th{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
.dt1{animation-delay:-.45s}.dt2{animation-delay:-.9s}@keyframes dt0{0%,60%,100%{opacity:1}70%{opacity:.25}}@keyframes dt1{0%,60%,100%{opacity:1}70%{opacity:.25}}@keyframes dt2{0%,60%,100%{opacity:1}70%{opacity:.25}}`;
  return [blob(300, 210, 280, 168, '#E3ECF7') + windowF(60, 48, 100, 84, { curtain: P.sage }) + floor(FL) + shadow(300, FL + 3, 200) + chair(168, 262, P.green) + person(pt) + wires
    + table(330, 272, 150, P.wood, 56) + laptop(356, 272, 110, lines) + mir(526, chair(526, 266, P.red)) + person(tech), css];
});

S('ncv', 'A technician tests the nerves in a patient’s arm with a small pen-shaped stimulator', () => {
  const FL = 340;
  const pt = { x: 150, y: 252, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.sky, sleeve: 'short' }, pants: P.navy, shoe: '#2B2B2B', face: { mouth: 'calm' },
    lean: 6, pose: { lean: 6, head: 4, armB: [10, 30], armF: [34, 56], legB: [86, 86], legF: [90, 92] }, anim: { eyes: 'blink', head: 'nh2' } };
  const tech = { x: 360, y: 252, dir: -1, lean: 22, skin: P.skin[1], hair: { st: 'bun' }, top: { kind: 'coat', c: P.white, len: 4, sleeve: 'long' }, lap: 52, pants: P.navy, shoe: '#2B2B2B', face: { bindi: true } };
  const [hx, hy] = handW(pt, 'F', 34, 56), tgt = [hx - 26, hy - 8];
  const path = samples(25, tl([[0, 0], [.3, 1], [.6, 1], [.8, 0], [1, 0]])).map(u => [tgt[0] - 10 + 20 * u, tgt[1] - 2]);
  const aF = follow(tech, 'F', path); tech.pose = { lean: 22, head: 14, armF: aF[0], armB: [30, 60], legB: [86, 86], legF: [90, 92] }; tech.anim = { armF: 'na1', foreF: 'na2', eyes: 'blink' };
  tech.hold = { F: `<g transform="rotate(-70)">${shape(rr(-4, -6, 8, 34, 3), P.navy, { w: 1.6 })}</g>` };
  const spikes = `<clipPath id="sc2"><rect x="220" y="92" width="120" height="66" rx="4"/></clipPath><g clip-path="url(#sc2)"><g class="sp">${[0, 1].map(i => `<g transform="translate(${220 + i * 120} 126)">${ink('M0 0h30l4 -2l3 -22l6 40l5 -24l4 8h68', { w: 2, col: '#7CF0A8' })}</g>`).join('')}</g></g>`;
  const css = anims({ na1: '4.4s linear', na2: '4.4s linear', sp: '2.2s linear', zap: '1.1s', nh2: '5s ease-in-out' }) + armKF('na', aF) + `@keyframes sp{to{transform:translateX(-120px)}}@keyframes zap{0%,40%,100%{opacity:0}50%,60%{opacity:1}}@keyframes nh2{0%,100%{transform:rotate(0)}50%{transform:rotate(8deg)}}`;
  return [blob(300, 210, 280, 168, '#E1EDE4') + screen(216, 88, 128, 74) + spikes + floor(FL) + shadow(260, FL + 3, 190) + chair(142, 262, P.yellow, { arm: false })
    + table(176, 232, 140, P.wood, 96) + person(pt) + mir(366, chair(366, 262, P.green, { arm: false })) + person(tech)
    + `<g class="zap">${ink(`M${tgt[0] - 2} ${tgt[1] - 16}l-6 8h8l-6 8`, { w: 2, col: P.saffron })}</g>`, css];
});

S('pft', 'A patient blows hard into a spirometer while a technician cheers her on', () => {
  const FL = 340;
  const pt = { x: 172, y: 252, skin: P.skin[0], hair: { st: 'pony' }, top: { kind: 'kurta', c: P.green, len: 4, sleeve: 'long' }, lap: 50, pants: P.cream, shoe: '#6B3F2A', face: { mouth: 'calm', bindi: true },
    lean: 6, anim: { eyes: 'blink' } };
  pt.headwear = `<g class="puff">${shape(ell(10, 10, 8, 6), P.skin[0], { w: 1.6 })}</g>` + shape(rr(16, -2, 8, 6, 2), P.navy, { w: 1.4 });
  const mouth = headW(pt, 14, 12);
  pt.pose = { lean: 6, head: 6, armB: [12, 48], armF: armTo(pt, 'F', mouth[0] + 26, mouth[1] + 20), legB: [86, 86], legF: [90, 92] };
  const dev = shape(rr(mouth[0] + 2, mouth[1] - 6, 54, 12, 5), P.white, { w: 1.9 }) + shape(rr(mouth[0] + 20, mouth[1] + 4, 12, 26, 4), P.steel, { w: 1.8 }) + ink(`M${mouth[0] + 56} ${mouth[1]}Q${mouth[0] + 120} ${mouth[1] + 40} 350 236`, { w: 1.6 });
  const tech = { x: 470, y: 196, dir: -1, lean: 4, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'coat', c: P.white, len: 58, sleeve: 'long' }, pants: P.navy, shoe: '#2B2B2B', face: { mouth: 'open' },
    pose: { lean: 4, head: 4, armF: [150, 40], armB: [8, 20], legB: [-3, 3], legF: [4, 5] }, anim: { armF: 'cheer', eyes: 'blink' } };
  tech.hold = { F: '' };
  const bar = `<g transform="translate(360 248)"><g class="bar">${fill('M0 0h14v-46h-14z', P.yellow, { dx: 0, dy: 0 })}</g></g>`;
  const css = anims({ puff: '3s ease-in-out', bar: '3s ease-in-out', cheer: '1.5s ease-in-out' }) + `.puff{transform-box:fill-box;transform-origin:center}@keyframes puff{0%,20%,100%{transform:scale(.4)}35%,75%{transform:scale(1.15)}}
.bar{transform-box:fill-box;transform-origin:50% 100%}@keyframes bar{0%,20%{transform:scaleY(.08)}60%,75%{transform:scaleY(1)}100%{transform:scaleY(.08)}}@keyframes cheer{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}`;
  return [blob(300, 210, 280, 168, '#E4F0E7') + clock(528, 70) + floor(FL) + shadow(280, FL + 3, 200) + table(250, 262, 170, P.wood, 66) + screen(344, 194, 60, 68, '', '#18332A') + bar
    + chair(164, 262, P.blue) + person(pt) + dev + person(tech), css];
});

S('sleep', 'A patient sleeps at home with sleep study sensors while the night passes', () => {
  const FL = 350, MAT = 262, lx = 112, ly = MAT - 14;
  const zz = (x, y, k, d) => `<g class="zz" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${k})">${ink('M0 0h12l-12 14h12', { w: 2.2 })}</g></g>`;
  const wires = ink(`M${lx - 6} ${ly - 20}Q${lx + 10} ${ly - 70} 200 190Q300 170 430 236M${lx + 70} ${ly - 18}Q300 220 432 244`, { w: 1.6 });
  const css = anims({ zz: '4.5s ease-out', tw: '2.2s ease-in-out', sw2: '5s linear' }) + `.zz{opacity:0}@keyframes zz{0%{opacity:0;transform:translate(0,8px)}20%{opacity:1}100%{opacity:0;transform:translate(26px,-50px)}}
.tw{transform-box:fill-box;transform-origin:center}@keyframes tw{0%,100%{opacity:1}50%{opacity:.3}}@keyframes sw2{to{transform:translateX(-60px)}}`;
  const night = `<clipPath id="wc2"><rect x="250" y="56" width="120" height="96" rx="4"/></clipPath><g clip-path="url(#wc2)">${fill('M250 56h120v96h-120z', '#22325E', { dx: 0, dy: 0 })}${moon(330, 96, 15)}<g class="tw">${star(276, 80)}</g><g class="tw" style="animation-delay:-1s">${star(300, 126)}</g></g>`;
  return [blob(300, 214, 280, 170, '#D9DDEB') + shape(rr(250, 56, 120, 96, 4), 'none') + night + windowF(250, 56, 120, 96, { sky: 'none', curtain: P.lilac }) + floor(FL) + shadow(230, FL + 3, 180)
    + bed(70, MAT, 320, { frame: P.woodD }) + lying({ x: lx, y: ly, len: 260, skin: P.skin[2], hair: { st: 'short', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.lilac }) + wires
    + table(410, 262, 100, P.wood, 76) + shape(rr(420, 226, 80, 36, 5), P.white) + `<clipPath id="ss"><rect x="428" y="232" width="48" height="22"/></clipPath><g clip-path="url(#ss)">${fill('M428 232h48v22h-48z', '#18332A', { dx: 0, dy: 0 })}<g class="sw2"><g transform="translate(428 243)">${ink(wave(120, 3, 8), { w: 1.3, col: '#7CF0A8' })}</g></g></g>`
    + zz(150, 196, 1, 0) + zz(170, 176, .8, 1.5) + zz(186, 160, .6, 3) , css];
});

/* ---------- healing therapies ---------- */
S('bowl', 'A therapist plays a singing bowl beside a person resting on a mat', () => {
  const FL = 352;
  const th = { x: 452, y: 268, dir: -1, lean: 16, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.saffron, len: 4, sleeve: 'long', dupatta: P.cream }, lap: 50, pants: P.cream, shoe: P.skin[1], face: { eyes: 'closed', mouth: 'calm', bindi: true } };
  const rim = samples(25, t => [372 + 24 * Math.cos(t * 2 * Math.PI), 286 + 6 * Math.sin(t * 2 * Math.PI)]);
  const aF = follow(th, 'F', rim); th.pose = { lean: 16, head: 10, armF: aF[0], armB: [30, 70], legB: [86, 86], legF: [90, 90] }; th.anim = { armF: 'ba1', foreF: 'ba2' };
  th.hold = { F: `<g transform="rotate(30)">${shape(rr(-3, -30, 6, 34, 3), P.woodD, { w: 1.6 })}</g>` };
  const ring = d => `<g class="rg" style="animation-delay:${d}s">${ink(ell(372, 288, 36, 12), { w: 1.6, col: '#10261C99' })}</g>`;
  const css = anims({ ba1: '3.6s linear', ba2: '3.6s linear', rg: '3.6s ease-out' }) + armKF('ba', aF) + `.rg{transform-box:fill-box;transform-origin:center;opacity:0}@keyframes rg{0%{opacity:.9;transform:scale(.7)}100%{opacity:0;transform:scale(3.4)}}`;
  return [blob(300, 220, 285, 168, '#F6E7CF') + plant(70, FL - 4, .9) + floor(FL) + shape(rr(96, FL - 16, 270, 14, 6), P.sage)
    + lying({ x: 126, y: FL - 38, len: 220, skin: P.skin[2], hair: { st: 'long', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.lilac, headTilt: -76 })
    + ring(0) + ring(1.2) + ring(2.4) + shape(`M346 286q26 30 52 0z`, '#C9A04A') + ink('M346 286h52', { w: 2 }) + shape(rr(430, 284, 50, 12, 4), P.woodD, { w: 2 }) + ink(`M438 296v${FL - 296}M472 296v${FL - 296}`, { w: 2.4 }) + person(th), css];
});

S('fork', 'A therapist holds a humming tuning fork near a resting client', () => {
  const FL = 340;
  const cl = { x: 186, y: 252, skin: P.skin[1], hair: { st: 'bun' }, top: { kind: 'kurta', c: P.lilac, len: 4, sleeve: 'long', dupatta: P.cream }, lap: 50, pants: P.cream, shoe: '#6B3F2A', face: { eyes: 'closed', mouth: 'calm', bindi: true },
    lean: -8, pose: { lean: -8, head: -4, armB: [10, 40], armF: [14, 44], legB: [86, 86], legF: [90, 92] }, anim: { chest: 'breathe' } };
  const th = { x: 380, y: 200, dir: -1, lean: 12, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'kurta', c: P.white, len: 40, sleeve: 'long' }, pants: P.cream, shoe: '#6B3F2A', face: { mouth: 'calm' } };
  const [hx, hy] = headW(cl, 34, -4); th.pose = { lean: 12, head: 14, armF: armTo(th, 'F', hx + 8, hy + 30), armB: [6, 16], legB: [-3, 3], legF: [4, 5] }; th.anim = { eyes: 'blink' };
  th.hold = { F: `<g transform="rotate(${-(th.pose.armF[0] + th.pose.armF[1] - 12)})" ><g class="vib">${ink('M0 0v-16M-6 -16h12M-6 -16v-30M6 -16v-30', { w: 2.4 })}</g></g>` };
  const arcs = `<g class="lub2">${ink(`M${hx + 8} ${hy - 30}q-10 10 0 20M${hx} ${hy - 36}q-16 16 0 32`, { w: 1.6 })}</g>`;
  const css = anims({ vib: '.12s linear', lub2: '1.6s ease-out' }) + `@keyframes vib{0%,100%{transform:translateX(0)}50%{transform:translateX(1.2px)}}.lub2{transform-box:fill-box;transform-origin:right center}@keyframes lub2{0%{opacity:0;transform:scale(.6)}30%{opacity:1}100%{opacity:0;transform:scale(1.3)}}`;
  return [blob(300, 210, 280, 168, '#ECE4F5') + windowF(450, 50, 100, 84, { curtain: P.lilac }) + floor(FL) + shadow(280, FL + 3, 180) + chair(178, 262, P.sage) + person(cl) + person(th) + arcs, css];
});

S('cradle', 'A therapist gently cradles a resting client’s head during a calm session', () => {
  const FL = 352, MAT = 262, lx = 226, ly = MAT - 14;
  const th = { x: 120, y: 272, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.green, len: 4, sleeve: 'long', dupatta: P.yellow }, lap: 50, pants: P.cream, shoe: '#6B3F2A', face: { eyes: 'closed', mouth: 'calm', bindi: true }, lean: 26 };
  th.pose = { lean: 26, head: 16, armF: armTo(th, 'F', lx - 6, ly + 16), armB: armTo(th, 'B', lx - 18, ly - 6), legB: [86, 86], legF: [90, 90] }; th.anim = { torso: 'sway' };
  const pulse = d => `<g class="pl" style="animation-delay:${d}s">${ink(circ(lx, ly, 34), { w: 1.5, col: '#10261C88' })}</g>`;
  const css = anims({ pl: '4s ease-out', sway: '6s ease-in-out' }) + `.pl{transform-box:fill-box;transform-origin:center;opacity:0}@keyframes pl{0%{opacity:.8;transform:scale(.9)}100%{opacity:0;transform:scale(2.2)}}@keyframes sway{0%,100%{transform:rotate(0)}50%{transform:rotate(2deg)}}`;
  return [blob(300, 214, 285, 168, '#E1EEE5') + plant(546, FL, .9) + floor(FL) + shadow(320, FL + 3, 200) + shape(rr(96, 280, 50, 12, 4), P.woodD, { w: 2 }) + ink(`M104 292v${FL - 292}M138 292v${FL - 292}`, { w: 2.4 })
    + bed(190, MAT, 320, { frame: P.steel }) + lying({ x: lx, y: ly, len: 270, skin: P.skin[2], hair: { st: 'short', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.white }) + pulse(0) + pulse(2) + person(th), css];
});

S('pass', 'A therapist moves her hands slowly above a resting client', () => {
  const FL = 352, MAT = 262, lx = 140, ly = MAT - 14;
  const th = { x: 330, y: 212, skin: P.skin[2], hair: { st: 'bun' }, top: { kind: 'kurta', c: P.mauve, len: 44, sleeve: 'long', dupatta: P.cream }, pants: P.cream, shoe: '#6B3F2A', face: { eyes: 'closed', mouth: 'calm', bindi: true }, lean: 20 };
  const pF = samples(25, t => [250 + 110 * (.5 - .5 * Math.cos(t * 2 * Math.PI)), 206 + 8 * Math.sin(t * 4 * Math.PI)]), pB = samples(25, t => [200 + 90 * (.5 - .5 * Math.cos(t * 2 * Math.PI + .5)), 202]);
  const aF = follow(th, 'F', pF), aB = follow(th, 'B', pB);
  th.pose = { lean: 20, head: 16, armF: aF[0], armB: aB[0], legB: [-3, 3], legF: [4, 5] }; th.anim = { armF: 'pa1', foreF: 'pa2', armB: 'pb1', foreB: 'pb2' };
  const sp = (x, d) => `<g class="spk" style="animation-delay:${d}s">${star(x, 214, .7)}</g>`;
  const css = anims({ pa1: '7s linear', pa2: '7s linear', pb1: '7s linear', pb2: '7s linear', spk: '3.5s ease-in-out' }) + armKF('pa', aF) + armKF('pb', aB) + `.spk{opacity:0;transform-box:fill-box;transform-origin:center}@keyframes spk{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.9;transform:scale(1)}}`;
  return [blob(300, 214, 285, 168, '#EFE3EE') + windowF(452, 50, 100, 84, { curtain: P.sage, inner: sun(480, 78, 12) }) + floor(FL) + shadow(280, FL + 3, 200) + person(th)
    + bed(100, MAT, 330, { frame: P.steel }) + lying({ x: lx, y: ly, len: 270, skin: P.skin[1], hair: { st: 'long', c: P.hair }, anim: { chest: 'breathe' }, blanket: P.sage }) + sp(240, 0) + sp(300, 1.2) + sp(360, 2.4), css];
});

S('talk', 'A therapist talks calmly while a client relaxes in a reclining chair', () => {
  const FL = 340;
  const cl = { x: 180, y: 256, skin: P.skin[2], hair: { st: 'short' }, top: { kind: 'shirt', c: P.sky, sleeve: 'long' }, pants: P.navy, shoe: '#2B2B2B', face: { eyes: 'closed', mouth: 'calm' },
    lean: -22, pose: { lean: -22, head: 2, armB: [16, 30], armF: [26, 40], legB: [74, 54], legF: [70, 50] }, anim: { chest: 'breathe' } };
  const th = { x: 440, y: 256, dir: -1, lean: 6, skin: P.skin[1], hair: { st: 'long' }, top: { kind: 'kurta', c: P.blue, len: 4, sleeve: 'long', dupatta: P.yellow }, lap: 52, pants: P.cream, shoe: '#6B3F2A', face: { bindi: true, mouth: 'smile' },
    pose: { lean: 6, head: 6, armF: [50, 74], armB: [46, 78], legB: [86, 86], legF: [90, 92] }, anim: { head: 'tk', eyes: 'blink' } };
  th.hold = { F: `<g transform="rotate(-20) translate(4 -6)">${book({ c: P.yellow })}</g>` };
  const [mx, my] = headW(th, 20, 10);
  const css = anims({ tk: '4s ease-in-out', say: '2s ease-out' }) + `@keyframes tk{0%,100%{transform:rotate(0)}30%{transform:rotate(-5deg)}60%{transform:rotate(3deg)}}.say{transform-box:fill-box;transform-origin:right center}@keyframes say{0%{opacity:0;transform:scale(.6)}30%{opacity:1}100%{opacity:0;transform:scale(1.2)}}`;
  const recl = shape(`M96 168Q80 170 82 186L118 280L150 272L120 178Q114 166 96 168Z`, P.red) + shape(rr(110, 262, 120, 24, 9), P.red) + ink('M122 286l-6 46M216 286l6 46', { w: 2.6 }) + shape(rr(226, 270, 56, 14, 6), P.red, { w: 2 });
  return [blob(300, 214, 280, 168, '#E4E8F3') + `<g class="glow2">${fill(circ(330, 120, 50), '#FFE3A3', { dx: 0, dy: 0, op: .55 })}</g>` + ink('M330 40v50', { w: 1.8 }) + shape('M310 90h40l-8 26h-24z', P.yellow, { w: 2 })
    + floor(FL) + shadow(280, FL + 3, 200) + recl + person(cl) + mir(446, chair(446, 266, P.green)) + person(th) + `<g class="say">${ink(`M${mx - 10} ${my - 6}q-8 8 0 16M${mx - 18} ${my - 12}q-12 14 0 28`, { w: 1.6 })}</g>`, css + `.glow2{animation:glow2 5s ease-in-out infinite}@keyframes glow2{0%,100%{opacity:.5}50%{opacity:.85}}`];
});

/* ---------- home page: a nurse rides to a patient's home ---------- */
S('scooter', 'A Nirogya nurse rides a scooter through Chandigarh on her way to a patient’s home', () => {
  const FL = 352;
  const far = o => `<g transform="translate(${o} 0)">${house(30, FL - 34, 120, 90, P.cream, P.red)}${tree(210, FL - 30, .8, P.sage)}${house(300, FL - 34, 100, 80, '#F2E2C4', P.green)}${tree(470, FL - 30, 1, P.sage)}${house(520, FL - 34, 70, 70, P.cream, P.blue)}</g>`;
  const near = o => `<g transform="translate(${o} 0)">${tree(90, FL + 2, 1.1, P.green)}${ink(`M330 ${FL}V170M330 170q20 0 30 12`, { w: 3 })}${shape(rr(354, 176, 18, 12, 4), P.yellow, { w: 1.6 })}${tree(520, FL + 2, .9, P.leaf)}</g>`;
  const road = shape(`M0 ${FL}h600v60h-600z`, '#CCD3CC', { dx: 0, dy: 0, noInk: true }) + `<g class="rd">${ink(Array.from({ length: 8 }, (_, i) => `M${i * 120} ${FL + 30}h56`).join(''), { w: 3, col: P.white })}</g>` + ink(`M0 ${FL}h600`, { w: 2.2 });
  const wheel = (x, y) => shape(circ(x, y, 25), '#2B2B2B') + `<g transform="translate(${x} ${y})"><g class="whl">${ink('M-14 0h28M0 -14v28M-10 -10l20 20M10 -10l-20 20', { w: 1.6, col: P.grey })}</g></g>` + shape(circ(x, y, 7), P.grey, { w: 1.6 });
  const rider = { x: 258, y: 254, skin: P.skin[2], hair: { st: 'pony' }, top: { kind: 'scrubs', c: P.scrub }, pants: P.scrub, shoe: P.white, face: { mouth: 'smile' }, lean: 10 };
  rider.headwear = shape('M-26 -2Q-30 -40 2 -42Q32 -40 28 -6Q16 -18 2 -18Q-14 -18 -26 -2Z', P.yellow, { w: 2.2 }) + ink('M-22 -6Q2 -20 26 -8', { w: 1.6 });
  rider.pose = { lean: 10, head: 0, armF: armTo(rider, 'F', 350, 196), armB: armTo(rider, 'B', 342, 196), legB: [78, 70], legF: [82, 74] }; rider.anim = { eyes: 'blink' };
  const scooter = wheel(226, 326) + wheel(380, 326) + shape(`M194 314Q186 262 236 258L306 258Q324 262 324 292L324 314Z`, P.red) + shape(rr(300, 300, 66, 12, 4), P.grey, { w: 2 })
    + shape(`M352 314L358 212Q362 196 378 198L388 208L380 314Z`, P.red) + shape(`M366 296Q382 288 400 304L404 316H364Z`, P.red, { w: 2 }) + shape(circ(386, 214, 7), P.yellow, { w: 1.6 }) + ink('M360 200l-14 -10M360 200l-6 -12', { w: 2.4 })
    + shape(`M222 248h88q8 0 6 10h-96q-4 -10 2 -10z`, '#2B2B2B', { w: 2 }) + shape(rr(186, 212, 52, 40, 6), P.navy) + shape(rr(206, 224, 12, 16, 2), P.white, { w: 1.2 }) + shape(rr(204, 228, 16, 8, 2), P.white, { w: 1.2 }) + `<rect x="209" y="225" width="6" height="14" fill="${P.red}"/><rect x="205" y="229" width="14" height="6" fill="${P.red}"/>`;
  const speed = `<g class="spd">${ink('M150 270h-40M160 292h-56M150 314h-30', { w: 2, col: '#10261C88' })}</g>`;
  const css = anims({ fr: '24s linear', nr: '7s linear', rd: '.9s linear', whl: '.6s linear', bump: '.6s ease-in-out', spd: '.9s ease-out' }) + `@keyframes fr{to{transform:translateX(-600px)}}@keyframes nr{to{transform:translateX(-600px)}}@keyframes rd{to{transform:translateX(-120px)}}@keyframes whl{to{transform:rotate(360deg)}}@keyframes bump{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}@keyframes spd{0%{opacity:0;transform:translateX(10px)}40%{opacity:1}100%{opacity:0;transform:translateX(-20px)}}`;
  return [blob(300, 190, 300, 150, P.mint) + sun(520, 64, 18) + `<g class="fr">${far(0)}${far(600)}</g>` + road + `<g class="nr">${near(0)}${near(600)}</g>` + speed + `<g class="bump">${scooter}${person(rider)}</g>`, css];
});
