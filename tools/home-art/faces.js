// Exact playing-card and mahjong faces drawn on 2D canvases (used as textures).
// Cards follow the standard index + pip layout: A one pip, 2 two pips (top/bottom), 3 three in a column, ... 10 ten pips;
// pips in the lower half are turned upside down, the bottom-right index is the top-left one rotated 180 degrees.

export const RED = '#CF2027', BLACK = '#15171C';
const SUIT = {
  h: 'M0 .44C-.14 .29-.5 .08-.5-.2C-.5-.37-.37-.46-.25-.46C-.13-.46-.04-.39 0-.28C.04-.39 .13-.46 .25-.46C.37-.46 .5-.37 .5-.2C.5 .08 .14 .29 0 .44Z',
  d: 'M0-.5C.09-.31 .24-.12 .39 0C.24 .12 .09 .31 0 .5C-.09 .31-.24 .12-.39 0C-.24-.12-.09-.31 0-.5Z',
  s: 'M0-.5C.12-.32 .5-.1 .5 .14C.5 .3 .38 .38 .27 .38C.17 .38 .08 .33 .04 .24C.05 .36 .1 .45 .19 .5L-.19 .5C-.1 .45-.05 .36-.04 .24C-.08 .33-.17 .38-.27 .38C-.38 .38-.5 .3-.5 .14C-.5-.1-.12-.32 0-.5Z',
  c: 'M0-.5A.23 .23 0 0 1 .2-.16A.23 .23 0 1 1 .06 .2C.07 .34 .11 .44 .19 .5L-.19 .5C-.11 .44-.07 .34-.06 .2A.23 .23 0 1 1-.2-.16A.23 .23 0 0 1 0-.5Z',
};
export const suitColor = s => (s === 'h' || s === 'd') ? RED : BLACK;

function pip(ctx, s, x, y, size, flip, color) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.rotate(Math.PI); ctx.scale(size, size);
  ctx.fillStyle = color || suitColor(s); ctx.fill(new Path2D(SUIT[s])); ctx.restore();
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

const L = -1, R = 1;
const PIPS = {
  2: [[0, -1], [0, 1]],
  3: [[0, -1], [0, 0], [0, 1]],
  4: [[L, -1], [R, -1], [L, 1], [R, 1]],
  5: [[L, -1], [R, -1], [0, 0], [L, 1], [R, 1]],
  6: [[L, -1], [R, -1], [L, 0], [R, 0], [L, 1], [R, 1]],
  7: [[L, -1], [R, -1], [0, -.5], [L, 0], [R, 0], [L, 1], [R, 1]],
  8: [[L, -1], [R, -1], [0, -.5], [L, 0], [R, 0], [0, .5], [L, 1], [R, 1]],
  9: [[L, -1], [R, -1], [L, -1 / 3], [R, -1 / 3], [0, 0], [L, 1 / 3], [R, 1 / 3], [L, 1], [R, 1]],
  10: [[L, -1], [R, -1], [0, -2 / 3], [L, -1 / 3], [R, -1 / 3], [L, 1 / 3], [R, 1 / 3], [0, 2 / 3], [L, 1], [R, 1]],
};

export const CW = 500, CH = 700;
function paper(ctx) {
  const g = ctx.createLinearGradient(0, 0, CW, CH); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#F3F0E8');
  ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
  ctx.strokeStyle = 'rgba(70,60,45,.14)'; ctx.lineWidth = 4; rr(ctx, 2, 2, CW - 4, CH - 4, 30); ctx.stroke();
}
function index(ctx, rank, s, color) {
  for (const flip of [0, 1]) {
    ctx.save(); if (flip) { ctx.translate(CW, CH); ctx.rotate(Math.PI); }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = `800 ${rank === '10' ? 74 : 80}px "Playfair Display"`;
    if (rank === '10') { ctx.save(); ctx.translate(50, 92); ctx.scale(.78, 1); ctx.fillText('10', 0, 0); ctx.restore(); } else ctx.fillText(rank, 50, 92);
    pip(ctx, s, 50, 134, 46, 0, color);
    ctx.restore();
  }
}
// rank: 'A','2'..'10','J','Q','K'; s: s/h/d/c
export function cardFace(rank, s) {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const ctx = cv.getContext('2d');
  paper(ctx); const col = suitColor(s);
  index(ctx, rank, s, col);
  const cx = CW / 2, cy = CH / 2, dx = 94, dy = 212, ps = 88;
  if (rank === 'A') {
    pip(ctx, s, cx, cy, s === 's' ? 300 : 250, 0);
    if (s === 's') { // the ace of spades carries the large ornamented pip
      ctx.save(); ctx.translate(cx, cy - 12); ctx.scale(150, 150); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = .022; ctx.stroke(new Path2D(SUIT.s)); ctx.restore();
      ctx.save(); ctx.translate(cx, cy - 4); ctx.scale(64, 64); ctx.fillStyle = '#fff'; ctx.fill(new Path2D(SUIT.s)); ctx.restore();
    }
  } else if (PIPS[rank]) {
    for (const [px, py] of PIPS[rank]) pip(ctx, s, cx + px * dx, cy + py * dy, ps, py > 0.01);
  } else { // court cards: framed panel with the rank letter (only their index edge shows in a fan)
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; rr(ctx, 112, 96, CW - 224, CH - 192, 14); ctx.stroke();
    const g = ctx.createLinearGradient(0, 96, 0, CH - 96); g.addColorStop(0, s === 'h' || s === 'd' ? '#FBE3D6' : '#DDE5F3'); g.addColorStop(1, s === 'h' || s === 'd' ? '#F6C9B8' : '#C3CFE6');
    ctx.fillStyle = g; rr(ctx, 122, 106, CW - 244, CH - 212, 9); ctx.fill();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 210px "Playfair Display"'; ctx.fillText(rank, cx, cy + 10);
    pip(ctx, s, cx - 70, 190, 70, 0); pip(ctx, s, cx + 70, CH - 190, 70, 1); ctx.restore();
  }
  return cv;
}

// jester cap drawn in a unit box (about 1.3 wide, 1.1 high), centred
function cap(ctx, x, y, size, big) {
  const A = big ? '#D9272E' : '#2A2D35', B = big ? '#F5B933' : '#8D93A0', C = big ? '#1E63B8' : '#555A66', D = big ? '#F7CF5B' : '#C9CDD6';
  ctx.save(); ctx.translate(x, y); ctx.scale(size, size); ctx.lineJoin = 'round';
  const part = (d, f) => { ctx.fillStyle = f; ctx.fill(new Path2D(d)); };
  part('M-.44 .22C-.66-.02-.74-.3-.58-.5C-.5-.26-.32-.1-.1 .22Z', A);
  part('M.44 .22C.66-.02 .74-.3 .58-.5C.5-.26 .32-.1 .1 .22Z', C);
  part('M-.26 .22C-.22-.14-.1-.44 0-.66C.1-.44 .22-.14 .26 .22Z', B);
  part('M-.5 .2Q0 .1 .5 .2L.47 .4Q0 .31-.47 .4Z', D);
  for (let i = 0; i < 5; i++) { const x0 = -.5 + i * .2; ctx.fillStyle = (i % 2 ? (big ? '#D9272E' : '#2A2D35') : (big ? '#1E63B8' : '#555A66')); ctx.beginPath(); ctx.moveTo(x0, .38 - Math.abs(i - 2) * .012); ctx.quadraticCurveTo(x0 + .1, .62, x0 + .2, .38 - Math.abs(i - 1) * .012); ctx.closePath(); ctx.fill(); }
  part('M-.5 .2Q0 .1 .5 .2L.47 .4Q0 .31-.47 .4Z', D);
  ctx.fillStyle = big ? '#C28A12' : '#6B707C'; for (const bx of [-.3, 0, .3]) { ctx.beginPath(); ctx.arc(bx, .29 + Math.abs(bx) * .1, .035, 0, 7); ctx.fill(); }
  for (const [bx, by] of [[-.6, -.54], [0, -.71], [.6, -.54]]) { const g = ctx.createRadialGradient(bx - .02, by - .03, .01, bx, by, .085); g.addColorStop(0, big ? '#FFF2B8' : '#fff'); g.addColorStop(1, big ? '#E9A81C' : '#8D93A0'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, .085, 0, 7); ctx.fill(); }
  ctx.restore();
}
function star(ctx, x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .34 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fill(); ctx.restore(); }
// big = true: the coloured joker (大王); false: the black one (小王)
export function jokerFace(big) {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const ctx = cv.getContext('2d');
  paper(ctx); const col = big ? RED : BLACK;
  for (const flip of [0, 1]) {
    ctx.save(); if (flip) { ctx.translate(CW, CH); ctx.rotate(Math.PI); }
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 50px "Playfair Display"';
    'JOKER'.split('').forEach((ch, i) => ctx.fillText(ch, 52, 62 + i * 48));
    ctx.restore();
  }
  cap(ctx, CW / 2 + 4, CH / 2 + 22, 292, big);
  star(ctx, CW / 2 + 150, CH / 2 - 214, 24, big ? '#F5B933' : '#8D93A0'); star(ctx, CW / 2 - 150, CH / 2 + 214, 18, big ? '#F5B933' : '#8D93A0');
  return cv;
}
export function cardBack(c1 = '#B3262B', c2 = '#8E1A20') {
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const ctx = cv.getContext('2d');
  ctx.fillStyle = '#FBFAF6'; ctx.fillRect(0, 0, CW, CH);
  const g = ctx.createLinearGradient(0, 0, CW, CH); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; rr(ctx, 30, 30, CW - 60, CH - 60, 26); ctx.fill();
  ctx.save(); rr(ctx, 30, 30, CW - 60, CH - 60, 26); ctx.clip(); ctx.strokeStyle = 'rgba(255,224,150,.55)'; ctx.lineWidth = 3;
  for (let i = -20; i < 40; i++) { ctx.beginPath(); ctx.moveTo(i * 44, 0); ctx.lineTo(i * 44 + CH, CH); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 44, 0); ctx.lineTo(i * 44 - CH, CH); ctx.stroke(); }
  ctx.restore(); ctx.strokeStyle = 'rgba(255,224,150,.9)'; ctx.lineWidth = 5; rr(ctx, 48, 48, CW - 96, CH - 96, 16); ctx.stroke();
  return cv;
}

// ---- mahjong faces (transparent canvas; the tile body supplies the ivory) ----
export const TW = 480, TH = 640;
const KAI = '"LXGW WenKai TC"';
function carve(ctx, draw) { // paint that sits in a shallow carved groove: dark upper-left lip, light lower-right lip
  ctx.save(); ctx.globalAlpha = .28; ctx.translate(-3, -3); draw('#3A2A12'); ctx.restore();
  ctx.save(); ctx.globalAlpha = .9; ctx.translate(2.5, 2.5); draw('#FFFFFF'); ctx.restore();
  draw(null);
}
function glyph(ctx, ch, x, y, size, color) {
  carve(ctx, c => { ctx.fillStyle = ctx.strokeStyle = c || color; ctx.lineJoin = 'round'; ctx.lineWidth = size * .04; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${size}px ${KAI}`; ctx.strokeText(ch, x, y); ctx.fillText(ch, x, y); });
}
export const MJ_RED = '#C4161C', MJ_GREEN = '#0B7A3E', MJ_BLUE = '#17347A';
export function tileFace(kind) {
  const cv = document.createElement('canvas'); cv.width = TW; cv.height = TH; const ctx = cv.getContext('2d');
  const cx = TW / 2, cy = TH / 2;
  if (kind === 'zhong') glyph(ctx, '中', cx, cy + 8, 470, MJ_RED);
  else if (kind === 'fa') glyph(ctx, '發', cx, cy + 6, 430, MJ_GREEN);
  else if (kind === 'bai') { carve(ctx, c => { ctx.strokeStyle = c || MJ_BLUE; ctx.lineWidth = 26; rr(ctx, 92, 112, TW - 184, TH - 224, 22); ctx.stroke(); ctx.lineWidth = 8; rr(ctx, 132, 152, TW - 264, TH - 304, 10); ctx.stroke(); }); }
  else if (/^w[1-9]$/.test(kind)) { glyph(ctx, '一二三四五六七八九'[+kind[1] - 1], cx, 176, 250, MJ_BLUE); glyph(ctx, '萬', cx, 430, 310, MJ_RED); }
  else if (/^t[1-9]$/.test(kind)) { // 筒: rings of circles in the usual arrangement
    const n = +kind[1];
    const ring = (x, y, r, col) => carve(ctx, c => { ctx.strokeStyle = c || col; ctx.lineWidth = r * .3; ctx.beginPath(); ctx.arc(x, y, r * .8, 0, 7); ctx.stroke(); ctx.fillStyle = c || (col === MJ_RED ? MJ_RED : MJ_RED); ctx.beginPath(); ctx.arc(x, y, r * .3, 0, 7); ctx.fill(); });
    const P = { 2: [[0, -1, MJ_GREEN], [0, 1, MJ_BLUE]], 3: [[-1, -1, MJ_BLUE], [0, 0, MJ_RED], [1, 1, MJ_GREEN]], 4: [[-1, -1, MJ_BLUE], [1, -1, MJ_GREEN], [-1, 1, MJ_GREEN], [1, 1, MJ_BLUE]], 5: [[-1, -1, MJ_BLUE], [1, -1, MJ_GREEN], [0, 0, MJ_RED], [-1, 1, MJ_GREEN], [1, 1, MJ_BLUE]] }[n];
    if (n === 1) { ring(cx, cy, 190, MJ_GREEN); carve(ctx, c => { ctx.strokeStyle = c || MJ_BLUE; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(cx, cy, 104, 0, 7); ctx.stroke(); }); }
    else if (P) for (const [px, py, col] of P) ring(cx + px * 112, cy + py * (n === 2 ? 140 : 168), n === 2 ? 112 : 84, col);
  }
  return cv;
}
// one face of a die: n pips; 1 and 4 are red as on Chinese dice
export function dieFace(n) {
  const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const ctx = cv.getContext('2d');
  ctx.fillStyle = '#FBFAF7'; ctx.fillRect(0, 0, S, S);
  const q = S / 4, P = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[n];
  for (const [x, y] of P) { const r = n === 1 ? 46 : 25, col = (n === 1 || n === 4) ? '#C4161C' : '#15171C';
    const g = ctx.createRadialGradient(x * q - r * .25, y * q - r * .3, r * .1, x * q, y * q, r); g.addColorStop(0, n === 1 || n === 4 ? '#E5484D' : '#3A3D46'); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * q, y * q, r, 0, 7); ctx.fill(); }
  return cv;
}
export async function loadFonts() {
  await Promise.all([document.fonts.load('800 80px "Playfair Display"', 'A234567890JQKOER'), document.fonts.load(`700 100px ${KAI}`, '中發萬一二三四五六七八九東南西北')]);
}

export function chipTop(c1 = '#1F5FBF', c2 = '#FFFFFF', c3 = '#F2C45A') {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; const ctx = cv.getContext('2d'), c = S / 2;
  ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(c, c, c, 0, 7); ctx.fill();
  ctx.fillStyle = c2; for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(c, c); ctx.rotate(i * Math.PI / 4); ctx.beginPath(); ctx.moveTo(-34, -c); ctx.lineTo(34, -c); ctx.lineTo(26, -c + 64); ctx.lineTo(-26, -c + 64); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = c3; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(c, c, c - 76, 0, 7); ctx.stroke();
  ctx.fillStyle = '#FBFAF6'; ctx.beginPath(); ctx.arc(c, c, c - 92, 0, 7); ctx.fill();
  ctx.strokeStyle = c1; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.arc(c, c, c - 108, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  ctx.save(); ctx.translate(c, c + 6); ctx.scale(170, 170); ctx.fillStyle = c1; ctx.fill(new Path2D(SUIT.s)); ctx.restore();
  return cv;
}
export function chipSide(c1 = '#1F5FBF', c2 = '#FFFFFF') {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 64; const ctx = cv.getContext('2d');
  ctx.fillStyle = c1; ctx.fillRect(0, 0, 1024, 64); ctx.fillStyle = c2; for (let i = 0; i < 8; i++) ctx.fillRect(i * 128 + 42, 0, 44, 64);
  return cv;
}
