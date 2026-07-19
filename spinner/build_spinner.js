const pptxgen = require('pptxgenjs');

const PAGE_W = 33.109375546806646; // matches poster A0 portrait exactly
const PAGE_H = 46.81076443569554;

const CYAN = '007A9E';
const DARK_BLUE = '3282B9';
const LIGHT_CYAN = '127B90';
const PURPLE = '756BB1';
const LIGHT_PURPLE = '685F8C';
const DEEP_TEAL = '1B6E85';
const INK = '1B474D';
const WHITE = 'FFFFFF';

const deck = new pptxgen();
deck.defineLayout({ name: 'A0_PORTRAIT', width: PAGE_W, height: PAGE_H });
deck.layout = 'A0_PORTRAIT';

const sl = deck.addSlide();
sl.background = { color: WHITE };

// ---------- Header band ----------
sl.addShape(deck.shapes.RECTANGLE, { x: 0, y: 0, w: PAGE_W, h: 4.6, fill: { color: CYAN }, line: { type: 'none' } });
sl.addText('Spin the Wheel', {
  x: 0, y: 0.55, w: PAGE_W, h: 2.2, align: 'center', valign: 'middle',
  fontFace: 'Arial', bold: true, fontSize: 96, color: WHITE, margin: 0,
});
sl.addText('An A0 companion for the poster "Synthetic oxygen metabolism mapping for clinical MRI"', {
  x: 2, y: 2.85, w: PAGE_W - 4, h: 1.5, align: 'center', valign: 'middle',
  fontFace: 'Arial', fontSize: 34, color: WHITE, margin: 0, italic: true,
});

// ---------- Instruction line ----------
sl.addText([
  { text: 'How to use: ', options: { bold: true, color: INK } },
  { text: 'spin the arrow, read the poster section it lands on, then find that section on the poster.', options: { color: '444444' } },
], {
  x: 2, y: 5.3, w: PAGE_W - 4, h: 1.1, align: 'center', valign: 'middle',
  fontFace: 'Arial', fontSize: 34, margin: 0,
});

// ---------- Wheel image ----------
const WHEEL_D = 24; // inches
const wheelX = (PAGE_W - WHEEL_D) / 2 - 2; // shift left to make room for side guide
const wheelY = 7.0;
sl.addImage({ path: 'wheel.png', x: wheelX, y: wheelY, w: WHEEL_D, h: WHEEL_D });

sl.addText('The sector you land on = the next poster section to read', {
  x: wheelX, y: wheelY + WHEEL_D + 0.25, w: WHEEL_D, h: 0.9,
  align: 'center', valign: 'middle', fontFace: 'Arial', fontSize: 24, italic: true, color: '666666', margin: 0,
});

// ---------- Arrow cutout guide (side column, next to the wheel) ----------
const guideX = wheelX + WHEEL_D + 0.6;
const guideW = PAGE_W - guideX - 0.6;
const guideY = wheelY;
const guideH = WHEEL_D;
sl.addShape(deck.shapes.RECTANGLE, {
  x: guideX, y: guideY, w: guideW, h: guideH,
  fill: { color: 'F7F6F2' }, line: { color: INK, width: 2, dashType: 'dash' },
});
sl.addText('Cut-out arrow', {
  x: guideX + 0.2, y: guideY + 0.4, w: guideW - 0.4, h: 1.3,
  fontFace: 'Arial', bold: true, fontSize: 30, color: INK, margin: 0, align: 'center',
});

const arrowW = 1.9;
const arrowH = 9.5;
const arrowX = guideX + (guideW - arrowW) / 2;
const arrowTopY = guideY + 2.0;
sl.addShape(deck.shapes.ISOSCELES_TRIANGLE, {
  x: arrowX, y: arrowTopY, w: arrowW, h: arrowH,
  fill: { color: INK }, line: { type: 'none' },
});
// Mounting hole marker near the base (bottom) of the arrow
const holeSize = 0.5;
const holeCX = arrowX + arrowW / 2;
const holeCY = arrowTopY + arrowH - 1.4;
sl.addShape(deck.shapes.OVAL, {
  x: holeCX - holeSize / 2, y: holeCY - holeSize / 2, w: holeSize, h: holeSize,
  fill: { color: WHITE }, line: { color: INK, width: 2.5, dashType: 'dash' },
});
sl.addShape(deck.shapes.OVAL, {
  x: holeCX - 0.06, y: holeCY - 0.06, w: 0.12, h: 0.12,
  fill: { color: INK }, line: { type: 'none' },
});

sl.addText('Mount at the wheel\u2019s center dot with a paper fastener (brad), then spin.', {
  x: guideX + 0.25, y: arrowTopY + arrowH + 0.4, w: guideW - 0.5, h: 3.2,
  fontFace: 'Arial', fontSize: 22, italic: true, color: '555555', margin: 0, align: 'center',
});

// ---------- Legend ----------
const legendTop = wheelY + WHEEL_D + 1.5;
sl.addText('Section key', {
  x: 2.5, y: legendTop, w: PAGE_W - 5, h: 1.2,
  fontFace: 'Arial', bold: true, fontSize: 44, color: INK, margin: 0,
});

const legendItems = [
  { label: 'Motivation', desc: 'Why this research matters', color: CYAN },
  { label: 'Background', desc: 'The science behind synthetic CMRO\u2082', color: DARK_BLUE },
  { label: 'Aim & Datasets', desc: 'What we set out to do, and with which data', color: LIGHT_CYAN },
  { label: 'Network Architecture', desc: 'How the model works', color: PURPLE },
  { label: 'Results', desc: 'What we found', color: LIGHT_PURPLE },
  { label: 'Conclusions', desc: 'Key takeaways', color: DEEP_TEAL },
];

const rowH = 1.3;
let ly = legendTop + 1.5;
const swatchX = 2.5;
const swatchSize = 0.85;
legendItems.forEach((item) => {
  sl.addShape(deck.shapes.RECTANGLE, { x: swatchX, y: ly + 0.08, w: swatchSize, h: swatchSize, fill: { color: item.color }, line: { color: WHITE, width: 1.5 } });
  sl.addText([
    { text: item.label + ' \u2014 ', options: { bold: true, color: INK } },
    { text: item.desc, options: { color: '444444' } },
  ], {
    x: swatchX + swatchSize + 0.5, y: ly, w: PAGE_W - (swatchX + swatchSize + 0.5) - 2.5, h: rowH,
    fontFace: 'Arial', fontSize: 30, valign: 'middle', margin: 0,
  });
  ly += rowH;
});

// ---------- Footer ----------
sl.addText('Gabriel Castrillon, Pietro Marcolongo, et al. \u2014 spinner-scientific-poster-template on GitHub', {
  x: 2, y: PAGE_H - 1.6, w: PAGE_W - 4, h: 1.0,
  align: 'center', fontFace: 'Arial', fontSize: 24, color: '888888', margin: 0,
});

deck.writeFile({ fileName: '/home/user/workspace/spinner-scientific-poster-template/spinner/spinner-A0-wheel.pptx' }).then(() => {
  console.log('written');
});
