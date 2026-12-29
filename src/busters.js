// The Busters New Place home page, cut into its real sections and cards.
// All positions are pixels in the 1920px design; the sheet shows x from 260 to 1660.
export const X0 = 260, W = 1400, H = 5975;
const r = (x, y, w, h, radius = 0, z = 1) => ({ x, y, w, h, radius, z });
const tilt = (cx, cy, h, turn, z) => ({ x: cx - 291, y: cy - h / 2, w: 582, h, radius: 34, turn, z });
export const parts = [
  { name: 'Hero', text: 'The jar stands between the two halves of the headline. Two buttons: shop all, or find a flavor.', top: 0, end: 908,
    up: [r(1210, 659, 125, 42, 21, .2), r(1347, 659, 189, 42, 21, .2), { ...r(794, 361, 333, 451, 0, 1.25), round: '50% / 6%' }] },
  { name: 'Category cards', text: 'Five tilted cards, each with a short line on what is inside.', top: 908, end: 2711,
    up: [tilt(1295, 1150, 308, 2.15, .6), tilt(1302, 1431, 277, -2.15, .8), tilt(1295, 1713, 308, 2.15, 1), tilt(1302, 1999, 286, -2.15, 1.2), tilt(1295, 2284, 306, 2.15, 1.4)] },
  { name: 'Shop by state of mind', text: 'Wake up, lock in, wind down or give better. It helps shoppers who don\u2019t know a product name yet.', top: 2711, end: 3632,
    up: [r(370, 2891, 401, 129, 14, .7), r(1150, 2891, 401, 129, 14, .7), { ...r(774, 2953, 370, 544, 0, 1.2), round: '50% / 3%' }, r(370, 3423, 401, 129, 14, 1.5), r(1150, 3423, 401, 129, 14, 1.5)] },
  { name: 'Best sellers', text: 'A product slider. Discounted cards show a sale badge, the old price and the new one.', top: 3632, end: 4532,
    up: [r(320, 3856, 390, 479, 16, .7), r(732, 3856, 390, 479, 16, 1.25), r(1144, 3856, 390, 479, 16, .7)] },
  { name: 'Tea banner', text: 'One promo with its own picture, text and link.', top: 4532, end: 5139,
    up: [r(320, 4986, 225, 42, 21, .2), { ...r(1147, 4602, 300, 470, 0, 1.1), clip: 'polygon(0 0,100% 0,100% 17%,98% 22%,91% 76%,85% 76%,86% 92%,72% 99%,30% 99%,27% 86%,7% 76%,2% 22%,0 17%)' }] },
  { name: 'Collections', text: 'Six collections from teas to apparel, and a link to everything.', top: 5139, end: 5975,
    up: [r(644, 5239, 308, 330, 5, .6), r(968, 5239, 308, 330, 5, 1), r(1292, 5239, 308, 330, 5, .6), r(320, 5584, 308, 330, 5, 1), r(644, 5584, 308, 330, 5, 1.4), r(968, 5584, 308, 330, 5, 1)] }
];
