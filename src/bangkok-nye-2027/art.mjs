// Drawings for places we have no honest photo of. Plain SVG, no files. Every drawing sits next to the text it illustrates, so it is hidden from screen readers.
const N = {
  night: '#14122b', plum: '#2b1233', wine: '#4a1230', gold: '#ffc44d', cream: '#fff1dc', coral: '#ff7d66', pink: '#ff5fa2',
  teal: '#0a3d47', aqua: '#7fe0d0', blue: '#2b3aa0', sky: '#8fb8ff', lilac: '#c9bdf5', leaf: '#1f7a58', red: '#e0362c', white: '#fffaf2',
}
const n = v => +v.toFixed(1)
const turn = (count, fn, from = 0) => Array.from({ length: count }, (_, i) => fn(from + i * 2 * Math.PI / count, i)).join('')
const at = (cx, cy, r, a) => [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))]
const circle = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`
const box = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`
const path = (d, fill = 'none', more = '') => `<path d="${d}" fill="${fill}" ${more}/>`
const line = (d, stroke, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`
const svg = (w, h, body, cls) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`

/** One firework: rays that end in a dot. */
export const burst = (cx, cy, r, color, count = 16, w = 3) => turn(count, (a, i) => {
  const [x1, y1] = at(cx, cy, r * .28, a), [x2, y2] = at(cx, cy, r * (i % 2 ? .72 : .92), a)
  return line(`M${x1} ${y1}L${x2} ${y2}`, color, w) + circle(...at(cx, cy, r * (i % 2 ? .84 : 1.06), a), w * .9, color)
})
const stars = (list, color = N.cream) => list.map(([x, y, r = 2]) => circle(x, y, r, color)).join('')
const wave = (y, w, color, sw = 4, step = 40, amp = 8) => { let d = `M${-step} ${y}`; for (let x = -step; x < w + step; x += step) d += `q${step / 4} ${-amp} ${step / 2} 0t${step / 2} 0`; return line(d, color, sw) }

/** Bangkok on the horizon: Wat Arun, the pixelled tower, the bridge, the Ferris wheel. Filled with currentColor. */
export const skyline = svg(1440, 200, `<g fill="currentColor"><path d="M0 200v-46h40v-30h46v44h26v-70h52v58h30v-28h44v72zM232 200l8-40 12-6 8-52 8-30 4-34 4 34 8 30 8 52 12 6 8 40zM196 200l6-28 8-24 3-22 3 22 8 24 6 28zM318 200l6-28 8-24 3-22 3 22 8 24 6 28zM372 200v-60h50v-34h54v62h28v-86h20V62h38v26h14v112zM596 200V88h34v52h30v-32h58v92zM742 200v-26h54v-62h16V84h14V54h12V30h34v18h10v26h-10v22h14v30h10v74zM916 200v-76h48v-26h40v64h34v38zM1310 200v-54h36v-30h40v44h54v40z"/><path d="M1040 200v-8h270v8z"/><path d="M1168 200l-8-6 20-68h4l20 68-8 6-14-52z"/></g><g fill="none" stroke="currentColor"><circle cx="1182" cy="110" r="74" stroke-width="5"/><circle cx="1182" cy="110" r="60" stroke-width="1.5"/>${turn(16, a => { const [x, y] = at(1182, 110, 74, a); return `<path d="M1182 110L${x} ${y}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="currentColor" stroke="none"/>` })}</g>`, 'skyline')

/** The countdown: a Ferris wheel with 60 lights, one for each second. site.js turns them on. */
export const wheel = svg(480, 520, `<g class="legs">${line('M240 240L140 512M240 240L340 512M110 512H370', 'currentColor', 7)}</g><g class="spokes">${turn(20, a => { const [x, y] = at(240, 240, 196, a); return line(`M240 240L${x} ${y}`, 'currentColor', 1.4) })}</g><circle cx="240" cy="240" r="196" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="240" cy="240" r="178" fill="none" stroke="currentColor" stroke-width="1.4"/><circle class="hub" cx="240" cy="240" r="132"/><g class="lights">${turn(60, (a, i) => { const [x, y] = at(240, 240, 218, a); return `<circle cx="${x}" cy="${y}" r="${i % 5 ? 4.5 : 8}"/>` }, -Math.PI / 2)}</g>`, 'wheel')

export const lights = svg(1200, 60, line('M-10 6q155 62 310 0 155 62 310 0 155 62 310 0 155 62 310 0', 'currentColor', 2) + Array.from({ length: 32 }, (_, i) => { const x = 18 + i * 38, t = ((x + 10) % 310) / 310; return circle(x, n(6 + 124 * t * (1 - t) + 8), 5.5, [N.gold, N.coral, N.aqua, N.pink][i % 4]) }).join(''), 'lights-string')

/* ---------- boats: a simplified seating plan. lit = open when checked, dashed = not confirmed, dark = full ---------- */
const areas = { roof: [196, 34, 250, 40], bow: [470, 82, 82, 40], d2edge: [118, 82, 340, 46], d2mid: [170, 90, 236, 30], d1edge: [92, 136, 440, 46], d1mid: [150, 144, 320, 30] }
export const boat = ({ open = [], ask = [], trim = N.aqua }) => {
  const seat = k => { const [x, y, w, h] = areas[k], on = open.includes(k), q = ask.includes(k)
    return box(x, y, w, h, on ? N.gold : '#123f4a', 6, q ? `stroke="${N.gold}" stroke-width="3" stroke-dasharray="8 7"` : on ? '' : 'stroke="#2f6570" stroke-width="1.5"') + (on && !k.endsWith('edge') ? Array.from({ length: Math.floor(w / 26) }, (_, i) => circle(x + 16 + i * 26, y + h / 2, 5, N.wine)).join('') : '') }
  return svg(640, 260, `${line('M196 34V20H446V34M210 20V74M320 20V74M432 20V74', trim, 3)}${seat('roof')}${seat('bow')}${seat('d2edge')}${seat('d2mid')}${seat('d1edge')}${seat('d1mid')}
    ${line('M96 131H552M112 78H470', trim, 3)}${path('M40 186H604q-14 40-52 46H96q-40-6-56-46z', trim)}${line('M66 200H586', N.white, 3)}${wave(240, 640, '#8fd9d6', 3)}${wave(252, 640, '#4d97a0', 3)}`, 'boat')
}
export const boats = {
  145: { open: ['d1mid', 'd2mid'], trim: '#ff9d6b' }, 30: { open: ['d1mid'], trim: '#7fe0d0' },
  148: { open: ['d2mid', 'd2edge'], trim: '#c9bdf5' }, 149: { ask: ['roof', 'd2edge', 'd1edge'], trim: '#ff8fb8' },
  99: { open: ['d2mid', 'd2edge'], trim: '#ff8fb8' }, 133: { open: ['d1mid', 'd1edge', 'd2mid', 'd2edge'], trim: '#7fe0d0' }, 134: { open: ['roof', 'bow'], trim: '#ff9d6b' }, 132: { open: ['d1mid', 'd1edge', 'd2mid', 'd2edge'], trim: '#c9bdf5' },
}

/* ---------- rooftops: one scene per floor ---------- */
const city = (y, color) => path(`M0 400V${y + 40}h34v-26h40v52h28v-70h36v40h30v-20h42v54h26v-92h38v66h30v-30h44v44h52V400z`, color)
const flute = (x, y, c = N.gold, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${path('M-18 0H18L12 74q-12 14-24 0z', c)}${line('M0 82V140M-22 142H22', N.cream, 5)}${stars([[-4, 20, 3], [6, 38, 3], [-2, 54, 3]], N.white)}</g>`
const scenes = {
  92: ['#101a52', `${burst(92, 92, 56, N.pink, 14)}${burst(330, 66, 40, N.gold, 12)}${city(300, '#0a1038')}${path('M150 400V44H250V400z', '#3d56c9')}${[[230, 96, 20], [210, 116, 40], [222, 136, 28], [150, 176, 26], [150, 196, 44], [150, 216, 22], [214, 262, 36], [196, 282, 54], [230, 302, 20]].map(([x, y, w]) => box(x, y, w, 20, '#101a52')).join('')}${box(136, 38, 128, 26, N.gold, 4)}${stars([[156, 51, 5], [178, 51, 5], [200, 51, 5], [222, 51, 5], [244, 51, 5]], N.wine)}`],
  16: ['#23307f', `${circle(284, 116, 68, N.cream)}${circle(262, 100, 11, '#e3d5bd')}${circle(306, 138, 15, '#e3d5bd')}${stars([[60, 60], [112, 116, 3], [172, 48], [44, 170], [370, 220]])}${city(290, '#111a55')}<g transform="rotate(-28 176 234)">${box(96, 204, 150, 58, N.coral, 14)}${box(236, 196, 34, 74, N.gold, 8)}${box(72, 214, 30, 38, N.plum, 8)}</g>${line('M176 262V400M176 290L120 400M176 290L232 400', N.gold, 10)}`],
  24: ['#5d1f57', `${burst(200, 96, 74, '#a24b8e', 18)}${box(60, 292, 280, 18, N.gold, 9)}${line('M200 310V400', N.gold, 12)}${[126, 236].map(x => path(`M${x} 292V196q0-22 14-34V112h20v50q14 12 14 34V292z`, N.leaf) + path(`M${x + 14} 142V104q10-10 20 0V142z`, N.gold) + box(x + 5, 214, 38, 44, N.cream, 4)).join('')}${flute(200, 150)}`],
  23: ['#8c2f6d', `${circle(200, 128, 74, '#d9d2f7')}${[96, 112, 128, 144, 160].map(y => line(`M${n(200 - Math.sqrt(74 ** 2 - (y - 128) ** 2))} ${y}H${n(200 + Math.sqrt(74 ** 2 - (y - 128) ** 2))}`, '#8c2f6d', 2)).join('')}${[22, 48].map(r => `<ellipse cx="200" cy="128" rx="${r}" ry="74" fill="none" stroke="#8c2f6d" stroke-width="2"/>`).join('')}${line('M200 0V54', N.cream, 3)}${city(300, '#5c1b49')}${[120, 280].map(x => path(`M${x - 48} 236H${x + 48}q-8 44-48 46q-40-2-48-46z`, N.gold) + line(`M${x} 284V350M${x - 26} 352H${x + 26}`, N.cream, 5)).join('')}`],
  100: ['#0f5a78', `${box(0, 0, 400, 150, '#1b2467')}${circle(306, 76, 34, N.cream)}${city(70, '#101747').replace('400z', '170z').replace('M0 400', 'M0 170')}${path('M40 170H360L400 400H0z', '#39c1cf')}${[214, 262, 318].map(y => wave(y, 400, '#a8f0ee', 4, 56, 7)).join('')}<ellipse cx="292" cy="246" rx="42" ry="12" fill="${N.cream}" opacity=".85"/>${line('M88 142q0-26 20-26V268M136 142q0-26 20-26V268M108 196H156M108 226H156M108 256H156', N.white, 7)}${circle(208, 316, 40, N.coral)}${circle(208, 316, 18, '#39c1cf')}`],
  18: ['#3d7fd6', `${circle(320, 82, 38, N.gold)}${path('M40 128L200 52L360 128z', N.white)}${box(40, 128, 320, 22, '#dbe8ff')}${[62, 134, 206, 278].map(x => box(x - 8, 150, 60, 12, N.white, 3) + box(x, 162, 44, 170, N.white) + [10, 22, 34].map(d => line(`M${x + d} 170V326`, '#b9d2fb', 3)).join('') + box(x - 8, 332, 60, 12, N.white, 3)).join('')}${box(24, 344, 352, 20, '#dbe8ff')}${box(0, 364, 400, 36, N.white)}${line('M0 382h20v-10h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20', '#3d7fd6', 4)}`],
  21: ['#2a0d1c', `${box(60, 60, 280, 280, N.red)}${line('M150 96h34q22 0 22 24V262a44 44 0 0 0 88 0', N.gold, 30)}${path('M276 262L250 186h88L312 262z', N.gold)}${line('M138 96h-22', N.cream, 14)}${stars([[206, 150, 9], [206, 182, 9], [206, 214, 9], [206, 246, 9], [226, 288, 9]], '#2a0d1c')}`],
  42: ['#f0852d', `${turn(16, a => { const p = at(200, 200, 300, a - .1), q = at(200, 200, 300, a + .1); return path(`M200 200L${p}L${q}z`, '#ffa04a') })}<g transform="rotate(-24 140 200)">${line('M140 210V350', N.wine, 16)}<ellipse cx="140" cy="150" rx="54" ry="66" fill="${N.pink}"/>${line('M90 140h100M88 162h104', N.gold, 8)}</g><g transform="rotate(24 260 200)">${line('M260 210V350', N.wine, 16)}<ellipse cx="260" cy="150" rx="54" ry="66" fill="${N.teal}"/>${line('M210 140h100M208 162h104', N.gold, 8)}</g>`],
  74: ['#174a8c', `${[[70, 70, 34], [338, 104, 44], [60, 262, 24], [330, 300, 26], [214, 52, 18]].map(([x, y, r]) => turn(6, a => { const [p, q] = at(x, y, r, a), [b1, b2] = at(x, y, r * .62, a - .32), [c1, c2] = at(x, y, r * .62, a + .32), [m1, m2] = at(x, y, r * .4, a); return line(`M${x} ${y}L${p} ${q}M${b1} ${b2}L${m1} ${m2}L${c1} ${c2}`, N.white, 4) })).join('')}${box(128, 156, 130, 176, N.gold, 12)}${line('M258 190h30q22 0 22 24v50q0 24-22 24h-30', N.cream, 14)}${[156, 193, 230].map(x => line(`M${x} 196V300`, '#e89e22', 9)).join('')}${path('M114 164q-8-42 34-44q14-34 50-22q40-10 48 24q34 4 24 42q-20 20-42 2q-20 26-44 2q-26 22-44-2q-12 12-26-2z', N.white)}`],
  68: ['#1d6b52', `${path('M70 400L130 150H270L330 400z', '#d9663d')}${line('M96 300H304M130 150L70 400M270 150L330 400M130 150H270M200 150V300', N.white, 5)}${box(90, 222, 220, 8, N.cream)}<g transform="rotate(32 270 120)"><ellipse cx="270" cy="92" rx="52" ry="64" fill="none" stroke="${N.gold}" stroke-width="11"/>${[-28, -10, 10, 28].map(d => line(`M${270 + d} 40V144`, N.cream, 2)).join('')}${[-34, -12, 12, 34].map(d => line(`M224 ${92 + d}H316`, N.cream, 2)).join('')}${line('M270 158V236', N.gold, 14)}</g>${line('M64 96q50-58 110-8', N.cream, 3, 'stroke-dasharray="3 11"')}${circle(60, 104, 20, '#e8f25a')}`],
}
export const scene = id => svg(400, 400, box(0, 0, 400, 400, scenes[id][0]) + scenes[id][1], 'scene')

/* ---------- dinner: the table seen from above ---------- */
const plate = (rim, well) => circle(200, 200, 158, rim) + circle(200, 200, 112, well)
const fork = c => line('M22 96v56q0 18 14 18t14-18V96M36 96V312', c, 6), knife = c => path('M356 92q26 40 14 104h-14z', c) + line('M360 190V312', c, 7)
const plates = {
  63: [`${box(0, 0, 400, 400, '#8a4a2b')}${[66, 132, 198, 264, 330].map(y => line(`M0 ${y}H400`, '#6f3820', 5)).join('')}${plate(N.cream, '#fff')}${path('M130 196a70 70 0 0 1 140 0z', '#f2a33c')}${path('M130 204a70 70 0 0 0 140 0z', N.leaf)}${stars([[170, 176, 7], [204, 160, 7], [236, 180, 7]], N.red)}`, N.gold],
  50: [`${box(0, 0, 400, 400, '#1c1420')}${circle(200, 200, 158, '#0c080e')}${[140, 124, 108, 92, 76].map(r => circle(200, 200, r, 'none', 'stroke="#43344a" stroke-width="3"')).join('')}${circle(200, 200, 56, N.red)}${path('M200 168q30 0 30 18q0 22-30 48q-30-26-30-48q0-18 30-18z', N.gold)}`, N.gold],
  93: [`${box(0, 0, 400, 400, '#fbf6ea')}${plate('#e3b861', '#fffdf8')}${turn(24, a => circle(...at(200, 200, 135, a), 7, '#fffdf8'))}${turn(8, a => { const [x, y] = at(200, 200, 62, a); return `<ellipse cx="${x}" cy="${y}" rx="34" ry="15" transform="rotate(${n(a * 180 / Math.PI)} ${x} ${y})" fill="#efd08c"/>` })}${circle(200, 200, 26, '#e3b861')}`, '#c79636'],
  146: [`${box(0, 0, 400, 400, '#176d86')}${plate(N.white, '#d9f1f2')}${line('M252 154a66 66 0 1 0 4 86', N.coral, 34)}${line('M224 136l-14 22M178 142l8 24M146 176l24 12M140 218l26-4M160 252l20-18M200 270l4-26', '#ffb3a1', 5)}${path('M250 238l34-6-8 34z', N.coral)}${path('M238 196a24 24 0 0 1 48 0z', N.gold)}${line('M262 172v24', '#fff', 3)}`, N.white],
  147: [`${box(0, 0, 400, 400, '#14395c')}${[40, 110, 290, 360].map(y => wave(y, 400, '#2a648f', 5, 80, 12)).join('')}${plate(N.gold, N.white)}${[[162, 164, 34, N.leaf], [242, 170, 30, N.red], [160, 244, 30, '#f2a33c'], [236, 242, 36, N.teal]].map(([x, y, r, c]) => circle(x, y, r, c) + circle(x, y, r * .55, N.cream)).join('')}`, N.cream],
  43: [`${box(0, 0, 400, 400, '#b5305f')}${turn(20, a => { const p = at(200, 200, 176, a); return circle(...p, 15, N.gold) })}${circle(200, 200, 158, '#d9dde4')}${circle(200, 200, 148, '#eef1f5')}${turn(5, (a, i) => { const [x, y] = at(200, 200, 92, a); return circle(x, y, 38, '#b9c0cb') + circle(x, y, 31, ['#e8862a', N.leaf, N.red, '#f7dc8b', '#7a3b1f'][i]) }, -Math.PI / 2)}${circle(200, 200, 42, '#f3cf8c')}${stars([[188, 190, 5], [212, 196, 6], [198, 216, 5]], '#c98a3a')}`, ''],
  16: [`${box(0, 0, 400, 400, '#0f1340')}${plate('#2a3594', '#0b0e33')}${[90, 66, 40].map(r => circle(200, 200, r, 'none', 'stroke="#4b5bd0" stroke-width="2"')).join('')}${turn(12, a => line(`M200 200L${at(200, 200, 112, a)}`, '#2f3ba0', 2))}${burst(200, 200, 74, N.pink, 14)}${stars([[132, 168, 4], [268, 160, 4], [250, 264, 5], [152, 262, 4], [204, 116, 5]], N.gold)}`, N.gold],
}
export const table = id => svg(400, 400, plates[id][0] + (plates[id][1] ? fork(plates[id][1]) + knife(plates[id][1]) : ''), 'plate')

/* ---------- parties: our own posters, not the organisers' artwork ---------- */
const words = (rows, x, y, size, fill, anchor = 'start', lead = 1) => rows.map((t, i) => `<text x="${x}" y="${y + i * size * lead}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${t}</text>`).join('')
const posters = {
  46: ['#ffd62e', `${[190, 158, 126, 94, 62].map((r, i) => circle(200, 236, r, i % 2 ? '#ffd62e' : N.pink)).join('')}${circle(200, 236, 30, N.plum)}`, ['Fatboy', 'Slim'], N.plum, 74],
  150: ['#0b6f86', `${path('M40 92H252q22 0 22 22v92q0 22-22 22H122l-46 44v-44H40q-22 0-22-22v-92q0-22 22-22z', N.gold)}${path('M168 196H352q22 0 22 22v92q0 22-22 22h-20v44l-46-44H168q-22 0-22-22v-92q0-22 22-22z', N.pink)}${line('M58 134H232M58 170H140', '#0b6f86', 12)}${path('M222 222H302L262 268z', N.cream)}${line('M262 264V306M238 306H286', N.cream, 8)}`, ['Alcohol &amp;', 'Conversation'], N.cream, 50],
  101: ['#0f4a3a', `${turn(9, (a, i) => { const [x, y] = at(200, 256, 104, a); return `<path d="M0 0C46-46 128-42 168 0C128 42 46 46 0 0z" transform="translate(200 256) rotate(${n(a * 180 / Math.PI)})" fill="${['#1f8a5f', '#57c17a', '#ff5fa2'][i % 3]}"/>` + line(`M200 256L${x} ${y}`, '#0f4a3a', 4) }, -.3)}${circle(200, 256, 40, N.gold)}`, ['AMAXON'], N.cream, 70],
  59: ['#ff5a36', `${Array.from({ length: 9 }, (_, i) => line(`M200 210L${-200 + i * 100} 470`, N.plum, 4)).join('')}${[232, 256, 292, 344, 416].map(y => line(`M0 ${y}H400`, N.plum, 4)).join('')}${path('M88 210a112 112 0 0 1 224 0z', N.gold)}`, ['FVTURE'], N.plum, 72],
  66: ['#19b5c9', `${[0, 1, 2, 3, 4].map(i => `<ellipse cx="236" cy="262" rx="${46 + i * 48}" ry="${24 + i * 28}" fill="none" stroke="${i % 2 ? N.white : '#0b6f86'}" stroke-width="13"/>`).join('')}${circle(236, 252, 34, N.coral)}${circle(236, 252, 14, '#19b5c9')}`, ['Rave', 'Times'], '#062f3d', 80],
  52: ['#17121d', `${burst(200, 226, 178, '#5b4a2a', 26, 3)}${path('M56 214C104 172 160 190 200 206C240 190 296 172 344 214C348 280 296 316 246 300C222 292 210 276 200 262C190 276 178 292 154 300C104 316 52 280 56 214z', N.gold)}${path('M100 232q40-24 74 16q-42 28-74-16zM300 232q-40-24-74 16q42 28 74-16z', '#17121d')}${line('M344 214q42-60 26-116', N.gold, 6)}`, ['Midnight', 'Masquerade'], N.cream, 52],
  142: ['#ef4a3c', `${circle(200, 236, 122, N.gold)}${Array.from({ length: 10 }, (_, i) => box(0, 116 + i * 26, 400, 10, '#ef4a3c')).join('')}${path('M284 360C268 268 278 210 268 168', 'none', `stroke="${N.wine}" stroke-width="13" stroke-linecap="round"`)}${[-160, -125, -78, -38, -5].map(d => `<path d="M0 0C24-28 74-28 100 6C62-6 30-2 0 0z" transform="translate(268 168) rotate(${d})" fill="${N.wine}"/>`).join('')}`, ['Havana', 'Social'], N.wine, 74],
  53: ['#c9c2b6', `${path('M0 420V214L100 150V214L200 150V214L300 150V214L400 150V420z', '#2c2a2e')}${[34, 134, 234, 334].map((x, i) => box(x, 244, 46, 60, [N.gold, N.pink, N.gold, N.aqua][i])).join('')}${box(140, 330, 120, 90, N.coral)}${[346, 362, 378, 394].map(y => line(`M140 ${y}H260`, '#2c2a2e', 3)).join('')}`, ['The', 'Warehouse'], '#2c2a2e', 64],
  60: ['#3324a8', Array.from({ length: 13 }, (_, i) => { const h = [60, 118, 176, 92, 226, 150, 256, 132, 204, 84, 168, 112, 52][i]; return box(26 + i * 27, 262 - h / 2, 17, h, i % 3 ? N.lilac : N.gold, 8) }).join(''), ['TEMPO'], N.white, 86],
  51: ['#123b8f', `${path('M150 420V170q0-74 50-74t50 74V420z', '#0a2662')}${[196, 226, 256, 286, 316, 346, 376].map(y => stars([[176, y, 4], [200, y, 4], [224, y, 4]], N.gold)).join('')}<ellipse cx="200" cy="164" rx="142" ry="38" fill="${N.aqua}"/><ellipse cx="200" cy="158" rx="118" ry="26" fill="#2aa7bd"/>${burst(82, 88, 48, N.pink, 14)}${burst(326, 78, 40, N.gold, 12)}`, ['Centara', 'Grand'], N.cream, 70],
  144: ['#5a2b8c', `${burst(130, 144, 84, N.gold, 18)}${burst(290, 118, 60, N.pink, 14)}${burst(268, 214, 38, N.aqua, 12)}${path('M0 286H400V420H0z', '#2d1457')}${[306, 334, 362, 390].map((y, i) => wave(y, 400, [N.gold, N.pink, N.aqua, N.lilac][i], 5, 66, 9)).join('')}`, ['The Salil', 'Riverside'], N.cream, 62],
  64: ['#ffb020', `${line('M0 96q100 66 200 0t200 0', N.plum, 3)}${stars([[40, 122, 11], [100, 132, 11], [160, 120, 11], [240, 84, 11], [300, 66, 11], [360, 74, 11]], N.red)}${path('M66 330V262H112L146 196H296q18 0 18 18V262h26V330z', '#1f7a58')}${path('M152 208H214V262H126z', N.cream)}${box(228, 208, 72, 54, N.cream)}${line('M130 196H322', N.red, 14)}${circle(112, 334, 28, N.plum)}${circle(112, 334, 11, N.cream)}${circle(290, 334, 28, N.plum)}${circle(290, 334, 11, N.cream)}${line('M0 366H400', N.plum, 5)}`, ['Revolution', 'Khaosan'], N.plum, 62],
  143: ['#0c0c10', `${path('M92 404V214a108 108 0 0 1 216 0V404z', '#5d1330')}${path('M116 404V216a84 84 0 0 1 168 0V404z', N.red)}${line('M200 132V404M116 262H284M116 330H284', '#0c0c10', 12)}${circle(200, 212, 42, N.gold)}${turn(8, a => line(`M200 212L${at(200, 212, 42, a)}`, '#0c0c10', 5))}`, ['Sacristy ×', 'Countercultural'], N.cream, 41],
  94: ['#7a0f26', `${path('M200 96C232 156 316 196 316 262C316 322 246 330 214 292C214 334 226 358 244 372H156C174 358 186 334 186 292C154 330 84 322 84 262C84 196 168 156 200 96z', N.cream)}${path('M200 178l14 34h36l-29 22 11 36-32-22-32 22 11-36-29-22h36z', '#7a0f26')}`, ['ACES'], N.gold, 108],
  141: ['#f3ecff', `${path('M200 96a132 132 0 0 0 0 264z', '#2f22d8')}${path('M200 126a132 132 0 0 1 0 264z', '#ff4d3a')}`, ['DUAL'], '#17121d', 108],
  140: ['#b8f23c', `${path('M70 214H116L270 116V352L116 256H70z', '#17121d')}${[34, 62, 90].map(r => line(`M${292 + r * .2} ${234 - r}q${r * .85} ${r} 0 ${2 * r}`, '#17121d', 13)).join('')}`, ['HORN XL'], '#17121d', 68],
}
export const poster = (id, foot) => {
  const [bg, art, rows, ink, size] = posters[id], two = rows.length > 1, px = two ? Math.min(size, 56) : size
  const label = (t, x, anchor) => `<text x="${x}" y="38" font-size="17" font-weight="600" font-family="Anuphan" fill="${ink}" text-anchor="${anchor}">${t}</text>`
  return svg(400, 540, `${box(0, 0, 400, 540, bg)}${art}${box(0, two ? 400 : 420, 400, 140, bg)}<g font-family="Fahkwang" font-weight="600" letter-spacing="-.02em">${words(rows, 24, two ? 512 - px : 500, px, ink)}</g>${label(foot[0], 24, 'start')}${label(foot[1], 376, 'end')}`, 'poster-art')
}

/* ---------- mistakes: Thai warning signs, yellow diamonds with a black drawing ---------- */
const K = '#1c1630', signs = {
  iconsiam: line('M66 148V72H134V148M100 72V148', K, 9) + circle(82, 112, 5, K) + circle(118, 112, 5, K) + line('M54 60H146', K, 9),
  view: path('M44 100q56-58 112 0q-56 58-112 0z', K) + circle(100, 100, 22, '#ffc61a') + circle(100, 100, 10, K),
  return: path('M58 118l8-26q3-8 12-8h44q9 0 12 8l8 26v26h-16v-10H74v10H58z', K) + box(88, 68, 24, 12, K, 3) + path('M80 94h40l5 18H75z', '#ffc61a') + circle(76, 124, 5, '#ffc61a') + circle(124, 124, 5, '#ffc61a'),
  booking: line('M68 56H132M68 144H132', K, 10) + path('M76 62H124Q124 88 104 100Q124 112 124 138H76Q76 112 96 100Q76 88 76 62z', K) + path('M86 132q14-18 28 0z', '#ffc61a'),
  cruise: path('M46 112H154q-8 28-30 28H76q-24 0-30-28z', K) + box(72, 84, 58, 22, K, 4) + line('M100 84V60', K, 8),
  crossing: line('M100 48V96M80 72L100 48L120 72', K, 10) + [116, 134].map(y => line(`M52 ${y}q12-12 24 0t24 0 24 0 24 0`, K, 8)).join(''),
  coupon: box(72, 48, 56, 104, K, 11) + box(80, 62, 40, 70, '#ffc61a', 3) + line('M88 96l9 10 16-20', K, 7),
  rooftop: path('M62 60H138L104 104V140H126V148H74V140H96V104z', K) + path('M80 70H120L110 82H90z', '#ffc61a'),
}
export const sign = (id, i) => svg(200, 200, `<rect x="33" y="33" width="134" height="134" rx="16" transform="rotate(45 100 100)" fill="${K}"/><rect x="38" y="38" width="124" height="124" rx="13" transform="rotate(45 100 100)" fill="#ffc61a"/><g transform="translate(22 22) scale(.78)">${signs[id]}</g>`, 'sign')
export const bike = svg(120, 90, `${circle(26, 66, 19, 'none', 'stroke="currentColor" stroke-width="7"')}${circle(94, 66, 19, 'none', 'stroke="currentColor" stroke-width="7"')}${path('M24 62L40 40H70L82 34L78 22H90L98 62H88L84 48Q74 66 58 66H40z', '#ff5a4a')}${line('M76 20H92', 'currentColor', 6)}${path('M38 38Q44 16 56 14Q66 16 64 34L78 30V37L60 42z', 'currentColor')}${circle(60, 9, 9, '#3b45d6')}`, 'bike')

/* ---------- first time in Bangkok ---------- */
export const train = svg(900, 150, `${[60, 300, 540, 780].map(x => path(`M${x} 112h60l-14 38H${x + 14}z`, '#3b3170')).join('')}${box(0, 98, 900, 16, '#4d418c')}<g class="cars">${[0, 1, 2].map(i => box(120 + i * 214, 24, 206, 72, N.white, 12) + box(120 + i * 214, 72, 206, 9, N.red) + box(120 + i * 214, 82, 206, 6, '#1e3fa8') + [0, 1, 2, 3].map(j => box(138 + i * 214 + j * 44, 36, 32, 26, j % 3 ? '#22305f' : N.gold, 4)).join('')).join('')}${path('M742 24H766q32 12 40 52v8q0 12-12 12H742z', N.white)}${box(742, 72, 62, 9, N.red)}${box(742, 82, 63, 6, '#1e3fa8')}${path('M764 36q20 10 28 30h-28z', '#22305f')}</g>`, 'train')

const ticket = (body, c = N.white) => `<g transform="rotate(-7 160 110)">${path('M20 40q0-12 12-12H288q12 0 12 12v44a26 26 0 0 0 0 52v44q0 12-12 12H32q-12 0-12-12v-44a26 26 0 0 0 0-52z', c)}${body}</g>`
/** Four things a first-timer meets: the train ticket, the bill, the passport and the taxi sign. */
export const objects = [
  svg(320, 220, ticket(`${path('M44 60H276V88H44z', N.red)}${path('M44 92H276V98H44z', '#1e3fa8')}<text x="160" y="148" font-family="Fahkwang" font-weight="600" font-size="46" fill="${K}" text-anchor="middle">BTS</text>${Array.from({ length: 24 }, (_, i) => box(44 + i * 9.8, 160, i % 3 ? 3 : 6, 18, K)).join('')}`), 'object'),
  svg(320, 220, `<g transform="rotate(5 160 110)">${path('M80 6H240V206l-16-10-16 10-16-10-16 10-16-10-16 10-16-10-16 10-16-10-16 10z', N.white)}${[34, 54, 74].map((y, i) => line(`M100 ${y}H${[180, 164, 172][i]}M206 ${y}H220`, '#b9b3cf', 6)).join('')}${line('M100 96H220', K, 3, 'stroke-dasharray="3 8"')}<text x="160" y="164" font-family="Fahkwang" font-weight="600" font-size="78" fill="${N.red}" text-anchor="middle">++</text></g>`, 'object'),
  svg(320, 220, `<g transform="rotate(-9 160 110)">${box(88, 8, 144, 204, '#7a1230', 14)}${circle(160, 92, 38, 'none', `stroke="${N.gold}" stroke-width="5"`)}<ellipse cx="160" cy="92" rx="16" ry="38" fill="none" stroke="${N.gold}" stroke-width="4"/>${line('M122 92H198M130 70H190M130 114H190', N.gold, 4)}${line('M120 158H200M136 176H184', N.gold, 6)}</g>`, 'object'),
  svg(320, 220, `${line('M160 130V216', '#4d418c', 12)}${box(22, 24, 276, 112, '#14703f', 14)}${box(30, 32, 260, 96, 'none', 9, `stroke="${N.white}" stroke-width="3"`)}<text x="160" y="76" font-family="Anuphan" font-weight="600" font-size="34" fill="${N.white}" text-anchor="middle">วัดอรุณ</text><text x="160" y="112" font-family="Anuphan" font-weight="600" font-size="25" fill="${N.white}" text-anchor="middle">Wat Arun</text>`, 'object'),
]

/** One small drawing per stop on the evening's timeline. */
export const stops = {
  '13:00': '#ff5fa2|' + line('M70 44V156', K, 9) + path('M74 48H148L128 74L148 100H74z', K) + circle(98, 74, 9, '#ff5fa2'),
  '15:00': '#7fe0d0|' + path('M44 66H156V88a12 12 0 0 0 0 24V134H44V112a12 12 0 0 0 0-24z', K) + line('M112 74V126', '#7fe0d0', 4, 'stroke-dasharray="2 9"') + line('M62 88H94M62 108H86', '#7fe0d0', 7),
  '17:00': '#ffc44d|' + signs.coupon.replaceAll('#ffc61a', '#ffc44d'),
  '20:00': '#ff7d66|' + `<ellipse cx="82" cy="82" rx="26" ry="32" fill="${K}"/><ellipse cx="124" cy="72" rx="22" ry="28" fill="${K}"/>` + line('M82 116Q84 138 100 158Q116 130 124 102', K, 5),
  '23:20': '#8fb8ff|' + signs.crossing,
  '02:00': '#c9bdf5|' + box(62, 46, 76, 92, K, 18) + box(74, 62, 52, 32, '#c9bdf5', 6) + circle(80, 116, 6, '#c9bdf5') + circle(120, 116, 6, '#c9bdf5') + line('M74 142L62 158M126 142L138 158', K, 8),
}
export const stop = t => { const [c, d] = stops[t].split('|'); return svg(200, 200, circle(100, 100, 98, c) + d, 'stop') }

/** The tower on the rooftops page and tile: windows light up at random but always the same way. */
export const facade = svg(400, 620, `${box(0, 0, 400, 620, '#1b2467')}${burst(76, 92, 52, N.pink, 14)}${burst(338, 150, 40, N.gold, 12)}${line('M200 40V120', N.cream, 6)}${circle(200, 36, 9, N.red)}${path('M96 620V150H150V120H250V150H304V620z', '#3d56c9')}${Array.from({ length: 60 }, (_, i) => box(116 + (i % 5) * 36, 174 + Math.floor(i / 5) * 38, 24, 22, (i * 7 + (i >> 2)) % 5 < 2 ? N.gold : '#1b2467', 3)).join('')}`, 'facade')
export const posterTile = svg(400, 300, `${box(0, 0, 400, 300, '#ffd62e')}${[190, 158, 126, 94, 62].map((r, i) => circle(270, 150, r, i % 2 ? '#ffd62e' : N.pink)).join('')}${circle(270, 150, 30, N.plum)}`, 'vinyl')
