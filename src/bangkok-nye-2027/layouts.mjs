// One layout per category. Each gets (page, ui) and returns the inside of <main>. Items keep the anchor #e{id} used by the Hebrew guide.
import { author, instagram } from '../ui.mjs'
import { boat, boats, scene, table, poster, sign, bike, stop, burst, wheel, lights, train, objects, facade, posterTile } from './art.mjs'

const facts = (e, rows) => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
const tip = e => `<p class="tip">${e.tip}</p>`
const status = e => `<p class="status">${e.status}</p>`
const help = (g, ui) => g.help ? ` ${ui.inside('mistakes', ...g.help)}` : ''
const wave = `<svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V30q90-40 180 0t180 0 180 0 180 0 180 0 180 0 180 0 180 0V60z"/></svg>`
const spark = (color, n = 18) => `<svg class="spark" viewBox="0 0 200 200" aria-hidden="true">${burst(100, 100, 88, color, n, 3.5)}</svg>`

/** Hours after noon on 31 December, so 01:00 is 13. */
const hour = t => { const [h, m] = t.split(':').map(Number); return (h < 9 ? h + 24 : h) + m / 60 }
/** Who is on when: one bar per row, with midnight marked. rows: [id, name, start, end or ''] */
const night = (rows, from, to, label) => {
  const at = h => ((h - from) / (to - from) * 100).toFixed(2) + '%'
  const ticks = Array.from({ length: Math.floor((to - from) / 2) + 1 }, (_, i) => from + i * 2)
  return `<div class="night" style="--mid:${at(24)}"><h2>${label}</h2><div class="axis" aria-hidden="true">${ticks.map(h => `<span${h === 24 ? ' class="mid"' : ''} style="left:${at(h)}">${String(h % 24).padStart(2, '0')}:00</span>`).join('')}</div>
    <ul>${rows.map(([id, name, a, b]) => `<li><a href="#e${id}"><b>${name}</b><span class="lane"><span class="run${b ? '' : ' open'}" style="left:${at(hour(a))};width:${((b ? hour(b) : Math.min(hour(a) + 4, to)) - hour(a)) / (to - from) * 100}%"><span>${a}</span>${b ? `<span><span class="sr">to </span>${b}</span>` : '<span class="sr">end time not given</span>'}</span></span></a></li>`).join('')}</ul>${rows.some(r => !r[3]) ? '<p class="faded">Where a bar fades out, no closing time is given.</p>' : ''}</div>`
}

/** A category as a tile. Each one has its own colour, shape and picture. */
const tiles = {
  fireworks: ui => ui.photo('card-fireworks', '(max-width:700px) 100vw, 600px', { alt: '' }), city: ui => ui.photo('card-city', '(max-width:700px) 50vw, 290px', { alt: '' }),
  cruises: () => boat({ open: ['d1mid', 'd1edge', 'd2mid', 'roof'], trim: '#ff9d6b' }), roofs: () => facade, parties: () => posterTile, dinner: () => table(93),
  early: ui => ui.photo('card-early', '(max-width:700px) 50vw, 290px', { alt: '' }), mistakes: () => `<div class="signs3">${['return', 'view', 'crossing'].map(sign).join('')}</div>`,
}
export const cards = (pages, ui, cls) => `<ul class="tiles ${cls}">${pages.map(p => `<li class="tile" data-tile="${p.id}"><a href="${ui.href(p.id)}">${tiles[p.id](ui)}<span class="name"><b>${p.label}</b><span>${p.caption}</span></span></a></li>`).join('')}</ul>`

const arrive = { 2: 'By 20:00', 129: 'By 20:00', 3: 'From 17:00', 102: 'From 17:00', 128: 'By 21:00', 1: 'Before 10:00' }
const quiet = [96, 138, 137, 139]
const shapes = ['round', 'circle', 'arch', 'leaf']

export const layouts = {
  // Night, big photos, and a board that says when to be where.
  fireworks: (g, ui, { guide, shared }) => `<div class="hero-photo">${ui.photo('bridgeview', '100vw', { first: true })}<div class="wrap"><h1>${g.h1}</h1></div></div>
    <div class="wrap intro"><p class="lead">${g.lead}</p>${author(guide, shared)}</div>
    <nav class="wrap board" aria-label="When to arrive"><h2>When to arrive</h2><ul>${g.items.map(e => `<li><a href="#e${e.id}"><b>${arrive[e.id]}</b><span>${e.name}</span></a></li>`).join('')}</ul></nav>
    <div class="wrap places">${g.items.map((e, i) => `<article class="place" id="e${e.id}"><figure class="${['round', 'circle', 'arch'][i % 3]}">${ui.photo(e.photo, '(max-width:800px) 100vw, 760px')}</figure>
      <div class="sheet"><h2>${e.name}</h2>${ui.thai(e)}${facts(e, [['Where', e.area], ['When', e.time], ['Entry', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}</div>
    <section class="across" id="e${g.aside.id}">${ui.photo(g.aside.photo, '100vw')}<div class="wrap"><div class="sheet"><h2>${g.aside.name}, ${g.aside.area}</h2>${ui.thai(g.aside)}<p>${g.aside.text}</p>${tip(g.aside)}${ui.actions(g.aside)}</div></div></section>
    <section class="wrap crossing">${stop('23:20')}<div><h2>${g.crossing[0]}</h2><p>${g.crossing[1]}</p><p>${ui.inside('mistakes', 'crossing', g.crossing[2], 'button')}</p></div></section>`,

  // Loud squares first, then the page turns quiet for the temples.
  city: (g, ui) => {
    const card = (e, i, cls) => `<article id="e${e.id}" class="${cls}"><figure class="${shapes[i % 4]}">${ui.photo(e.photo, '(max-width:700px) 100vw, 560px', { first: i < 2 && !quiet.includes(e.id) })}</figure><div class="words"><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p><p class="when"><b>${e.time}</b> ${e.status}</p><p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`
    return `<div class="wrap title">${spark('#fff')}<h1>${g.h1}</h1><p class="lead">${g.lead}</p></div>
    <div class="wrap plaza">${g.items.filter(e => !quiet.includes(e.id)).map((e, i) => card(e, i, 'loud')).join('')}</div>
    <section class="calm"><div class="wrap"><h2 class="big">Prayers, a gong and a quieter midnight</h2><div class="temples">${g.items.filter(e => quiet.includes(e.id)).map((e, i) => card(e, 2, 'hush')).join('')}</div></div></section>`
  },

  // Each boat is drawn as a seating plan: what is lit was still open.
  cruises: (g, ui) => `<div class="hero-photo low">${ui.photo('fleet', '100vw', { first: true })}${wave}</div>
    <div class="wrap title"><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p></div>
    <div class="wrap">${night(g.items.map(e => [e.id, e.name, e.sails[0][0], e.sails[0][1]]), 20, 26, 'On the water')}</div>
    <div class="wrap boats"><p class="key"><span class="k-open">Open when checked</span><span class="k-ask">Not confirmed</span><span class="k-full">Not open</span><small>A simplified plan of each boat, not to scale</small></p>
    ${g.items.map(e => `<article id="e${e.id}"><div class="ship">${boat(boats[e.id])}</div><div class="pass"><header><h2>${e.name}</h2><p class="where">${e.area}</p>${ui.thai(e)}</header>
      ${e.sails.map(([a, b, n]) => `<p class="legs"><span>Sails <b>${a}</b></span><span>Back <b>${b}</b></span>${n ? `<small>${n}</small>` : ''}</p>`).join('')}${e.checkin ? `<p class="checkin">Check-in <b>${e.checkin}</b></p>` : ''}
      ${status(e)}<p>${e.text}</p>${tip(e)}</div><div class="stub"><p class="price">${e.price}</p><p>per person</p>${ui.actions(e)}</div></article>`).join('')}</div>
    <section class="moored">${wave}<div class="wrap duo"><figure class="circle">${ui.photo('deck', '(max-width:800px) 100vw, 460px')}</figure><div><h2>${g.where[0]}</h2><p>${g.where[1]}</p><h2>${g.sold[0]}</h2><p>${g.sold[1]}</p><p>${ui.out('boats', g.sold[2], 'link')}</p></div></div></section>
    <section class="wrap sooner"><h2>${g.sooner[0]}</h2><p>${g.sooner[1]}</p><p>${ui.inside(...g.sooner.slice(2), 'button')}</p></section>`,

  // A building. Take the lift: the lights come on at the floor you are reading.
  roofs: (g, ui) => `<div class="hero-photo tall">${ui.photo('mahanakhon', '(max-width:800px) 100vw, 50vw', { first: true })}<div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p></div></div>
    <div class="wrap tower"><nav class="lift" aria-label="Choose a floor"><p class="display" aria-hidden="true">Floor <b>${g.items[0].floor}</b></p><ul>${g.items.map(e => `<li><a href="#e${e.id}" title="${e.name}">${e.floor}<span class="sr"> ${e.name}</span></a></li>`).join('')}</ul></nav>
    <div class="floors"><div class="crown" aria-hidden="true"></div>${g.items.map(e => `<article id="e${e.id}"><p class="floor"><span class="sr">Floor </span>${e.floor}</p>
      <div class="room"><h2>${e.name}</h2><p class="where">${e.area}</p><p class="deal"><b>${e.price}</b><span>${e.time}</span></p>${status(e)}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div><div class="window">${scene(e.id)}</div></article>`).join('')}
      <section class="lobby"><h2>${g.sold[0]}</h2><p>${g.sold[1]}</p></section></div></div>`,

  // A wall of posters, after a chart of who is open when.
  parties: (g, ui) => `<div class="stage"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>${posterTile}</div></div>
    <div class="wrap">${night(g.items.map(e => { const [a, b] = e.time.replace('From ', '').split('–'); return [e.id, e.name, a, b || ''] }), 16, 30, 'Who’s open when')}</div>
    <div class="wrap wall">${g.items.map(e => `<article id="e${e.id}"><div class="paste">${poster(e.id, [e.area.split(', ').at(-1).replace(/^.*centralwOrld$/, 'centralwOrld').replace(/^Masked.*/, 'EmSphere').replace('Hotel party on the river', 'On the river').replace('Club night in Silom', 'Silom'), e.time.replace('From ', '')])}</div>
      <div><h2>${e.name}</h2><p class="where">${e.area}</p><p class="deal"><b>${e.price}</b><span>${e.time}</span></p>${status(e)}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}</div>
    <div class="crowd">${['party', 'disco', 'party2'].map(k => `<figure>${ui.photo(k, '(max-width:800px) 60vw, 34vw')}</figure>`).join('')}</div>
    <p class="wrap fine">The posters are drawn for this guide. They aren’t the organisers’ artwork.</p>`,

  // A laid table: a plate for each place, seen from above.
  dinner: (g, ui) => `<div class="wrap split"><div><h1>${g.h1}</h1><p class="lead">${g.lead}</p></div><figure class="arch">${ui.photo('table', '(max-width:800px) 100vw, 520px', { first: true })}</figure></div>
    <div class="wrap courses">${g.items.map(e => `<article id="e${e.id}"><div class="dish">${table(e.id)}</div><div class="menu-card"><h2>${e.name}</h2><p class="where">${e.area}</p><p class="leader"><span>${e.time}</span><i></i><b>${e.price}</b></p>${status(e)}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}
    <section class="gone"><h2>${g.sold[0]}</h2><p>${g.sold[1]}</p></section></div>`,

  // The sky changes with the hour, from morning to night.
  early: (g, ui) => {
    const n = g.items.length, spot = i => [50 + 900 * i / (n - 1), 250 - 200 * Math.sin(Math.PI * i / (n - 1))]
    return `<div class="sunrise"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
      <nav class="arc" aria-label="Choose a time"><svg viewBox="0 0 1000 280" aria-hidden="true"><path d="M${Array.from({ length: 37 }, (_, i) => spot(i / 4).map(v => v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/></svg>
      <ol>${g.items.map((e, i) => { const [x, y] = spot(i); return `<li data-sky="${i}" style="left:${(x / 10).toFixed(1)}%;top:${(y / 2.8).toFixed(1)}%"><a href="#e${e.id}"><b>${e.start}</b><span>${e.name}</span></a></li>` }).join('')}</ol></nav></div></div>
    ${g.items.map((e, i) => `<article class="sky" data-sky="${i}" id="e${e.id}"><div class="wrap">${boats[e.id] ? `<div class="ship">${boat(boats[e.id])}</div>` : e.id === 99 ? `<div class="ship">${boat({ open: ['d2mid', 'd2edge'], trim: '#ff8fb8' })}</div>` : `<figure class="${shapes[i % 4]}">${ui.photo(e.photo, '(max-width:800px) 100vw, 600px')}</figure>`}
      <div><p class="hour" aria-hidden="true">${e.start}</p><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p>${facts(e, [['When', e.time], ['Price', e.price], ['Places', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></div></article>`).join('')}`
  },

  // A road with a warning sign at every mistake.
  mistakes: (g, ui) => `<div class="ahead"><div class="wrap split"><div><h1>${g.h1.replace('8 ', '8&nbsp;')}</h1><p class="lead">${g.lead}</p></div><figure class="leaf">${ui.photo('omri', '(max-width:800px) 100vw, 480px', { first: true })}</figure></div>
      <nav class="wrap signs" aria-label="On this page"><ol>${g.items.map(m => `<li><a href="#${m.id}">${sign(m.id)}<span>${m.short}</span></a></li>`).join('')}</ol></nav></div>
    <div class="wrap road"><div class="ride" aria-hidden="true">${bike}</div>${g.items.map((m, i) => `<section id="${m.id}"><div class="post">${sign(m.id)}</div><div class="lesson"><h2>${i + 1}. ${m.name}</h2>
      <div class="risk"><p>${m.risk}</p><figure class="${shapes[(i + 1) % 4]}">${ui.photo(m.photo, '(max-width:800px) 60vw, 260px')}</figure></div>
      <div class="instead"><h3>What to do instead</h3><p>${m.fix}</p>${m.steps ? `<dl>${m.steps.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
      <p class="tip">${m.note}</p><p class="actions">${m.links.map(([k, label]) => k[0] === '#' ? ui.inside(k.slice(1), '', label) : ui.out(k, label, 'link')).join('')}</p></div></div></section>`).join('')}</div>`,
}

export const home = (guide, pages, ui) => `<div class="opening">${ui.photo('hero', '100vw', { first: true })}<div class="wrap"><div class="headline"><p class="date">${guide.date}</p><h1>${guide.h1.replace(' in ', '<br>in ')}</h1><p class="lead">${guide.lead}</p></div>
    <div class="countdown" data-until="2027-01-01T00:00:00+07:00">${wheel}<div class="hub-text"><p>Midnight in Bangkok is 17:00 UTC.</p><div class="digits" role="timer" aria-label="Time to midnight in Bangkok"><span><b></b> <i>days</i></span><span><b></b> hours</span><span><b></b> min</span><span><b></b> sec</span><small>to midnight in Bangkok</small></div></div></div></div></div>
  <section class="wrap choose" id="choose"><h2 class="big">${guide.choose}</h2>${cards(pages, ui, 'bento')}</section>
  <section class="evening"><div class="wrap"><h2 class="big">${guide.clockTitle}</h2><ol>${guide.clock.map(([t, text, id, hash, label]) => { const day = t < '09:00' ? '2027-01-01' : '2026-12-31'
    return id ? `<li data-at="${day}T${t}:00+07:00"><div class="mark">${stop(t)}</div><div class="slip"><time datetime="${day}T${t}+07:00">${t}</time><p>${text}</p>${ui.inside(id, hash, label)}</div></li>`
      : `<li class="peak" data-at="${day}T${t}:00+07:00"><div class="mark">${spark('#ffc44d', 24)}</div><video muted loop playsinline preload="none" width="720" height="1280" poster="img/burst-1080.webp" data-src="img/show.mp4" aria-label="Fireworks over the river in Bangkok on New Year’s Eve"></video><div class="slip"><time datetime="${day}T${t}+07:00">${t}</time><p>${text}</p></div></li>` }).join('')}</ol></div></section>
  <section class="personal"><div class="wrap"><div class="pictures"><figure class="arch">${ui.photo('beach', '(max-width:800px) 90vw, 500px')}</figure><figure class="circle">${ui.photo('omri', '220px')}</figure></div><div><p class="hello">${guide.omri.hello}</p><h2 class="big">${guide.omri.title}</h2>${guide.omri.text.map(t => `<p>${t}</p>`).join('')}<p class="actions">${ui.inside('mistakes', '', guide.omri.link, 'button')}${instagram()}</p></div></div></section>
  <section class="basics">${lights}<div class="wrap"><h2 class="big">${guide.basicsTitle}</h2><dl>${guide.basics.map(([t, d], i) => `<div>${objects[i]}<dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div><div class="rail">${train}</div></section>`

export const onward = (page, pages, ui) => {
  const i = pages.findIndex(p => p.id === page.id)
  return `<section class="onward"><div class="wrap"><h2 class="big">Where next?</h2>${cards([1, 2, 3, 4].map(n => pages[(i + n) % pages.length]), ui, 'row')}</div></section>`
}
