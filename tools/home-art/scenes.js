// The four lobby illustrations. Units: a playing card is 2.5 x 3.5, a mahjong tile 2.4 x 3.2 x 1.45; the ground is y = 0.
const look = (cam, pos, at, shiftY = 0, W, H) => { cam.position.set(...pos); cam.lookAt(...at); if (shiftY) cam.setViewOffset(W, H, 0, shiftY, W, H); cam.updateProjectionMatrix(); };
export const SCENES = {
  // 斗地主: the rocket (both jokers) over the ace of spades, with gold ingots and coins
  ddz({ scene, cam, card, ingot, coin, lights, place, F, W, H }) {
    lights(scene, { key: 0xFFF1DC, rim: 0xFFD08A, rimI: 1.2, shadowColor: 0x3A0906, shadow: .45, bounce: 0xB06A50 });
    look(cam, [0, 4.5, 17.9], [0.1, 1.72, 0], 84, W, H);
    scene.add(place(card(F.cardFace('A', 's')), -1.75, 2.1, -1.1, -.16, .2, .36));
    scene.add(place(card(F.jokerFace(false)), -.1, 2.22, -.55, -.16, .05, .08));
    scene.add(place(card(F.jokerFace(true)), 1.62, 2.06, .05, -.16, -.2, -.24));
    scene.add(place(ingot(), -1.95, 0, 1.25, 0, .4, 0, .82));
    scene.add(place(ingot(), -.8, 0, 2.3, 0, -.2, 0, .62));
    scene.add(place(coin(), .4, .05, 2.85, -Math.PI / 2, 0, .3, .6));
    scene.add(place(coin(), 1.1, .18, 2.45, -1.2, .55, .2, .6));
  },
  // 麻将: 發 · 中 · 八萬 with two dice
  mj({ scene, cam, tile, die, lights, place, F, W, H }) {
    lights(scene, { key: 0xFFFAEE, rim: 0xBFFFE0, rimI: 1.1, shadowColor: 0x022418, shadow: .48, keyPos: [-5, 9, 8], bounce: 0x5E8F7A });
    look(cam, [0, 6.4, 20.6], [.2, 1.45, 0], 92, W, H);
    scene.add(place(tile(F.tileFace('fa')), -2.6, 1.6, -.7, 0, .5, 0));
    scene.add(place(tile(F.tileFace('w8')), 2.6, 1.6, -.7, 0, -.5, 0));
    scene.add(place(tile(F.tileFace('zhong')), 0, 1.6, .7, 0, .05, 0, 1.1));
    scene.add(place(die(), 2.15, .4, 2.7, 0, .55, 0, .8));
    scene.add(place(die(), 3.35, .4, 1.9, 0, -.3, 0, .8));
  },
  // 大老二: the two of spades (the top card) over the three of diamonds (the card that leads)
  dle({ scene, cam, card, chip, lights, place, F, W, H }) {
    lights(scene, { key: 0xFFF8EE, rim: 0xA8D4FF, rimI: 1.2, shadowColor: 0x04163A, shadow: .45, bounce: 0x5F7FB0 });
    look(cam, [0, 4.2, 16.6], [-.1, 1.9, 0], 94, W, H);
    scene.add(place(card(F.cardFace('3', 'd')), -1.25, 2.1, -.8, -.16, .2, .27));
    scene.add(place(card(F.cardFace('2', 's')), .8, 2.12, .1, -.16, -.14, -.14, 1.08));
    scene.add(place(chip('#1F5FBF', '#FFFFFF'), -2.5, .07, .9, 0, .3, 0, .92));
    scene.add(place(chip('#D23A3A', '#FFFFFF'), -2.43, .19, .94, 0, .9, 0, .92));
    scene.add(place(chip('#1F5FBF', '#FFFFFF'), -2.53, .31, .88, 0, 1.4, 0, .92));
    scene.add(place(chip('#F2B632', '#FFFFFF'), 2.2, .07, 1.75, 0, .2, 0, .92));
  },
  // 十三支: a legal hand laid out in its three rows — AAA / 5-9 straight / 6-10 spade straight flush
  sss({ scene, cam, card, lights, place, F, W, H }) {
    lights(scene, { key: 0xFFF6EC, rim: 0xD9C2FF, rimI: 1.0, shadowColor: 0x180A3A, shadow: .42, keyPos: [-4, 11, 5], bounce: 0x8B78C8 });
    look(cam, [0, 25, 20.8], [0, 0, 0], 84, W, H);
    const rows = [[['A', 'h'], ['A', 's'], ['A', 'd']], [['5', 'c'], ['6', 'd'], ['7', 'h'], ['8', 'c'], ['9', 'd']], [['6', 's'], ['7', 's'], ['8', 's'], ['9', 's'], ['10', 's']]];
    const zs = [-3.55, -.35, 2.95];
    rows.forEach((r, i) => r.forEach(([k, s], j) => { const n = r.length, t = j - (n - 1) / 2, step = 1.42;
      scene.add(place(card(F.cardFace(k, s)), t * step, .05 + j * .05, zs[i] + t * t * .09, -Math.PI / 2, 0, -t * .06)); }));
  },
};
