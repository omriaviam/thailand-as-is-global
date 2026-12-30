// One layout per category. Each gets (page, ui) and returns the inside of <main>. Items keep the anchor #e{id}.
import { author } from '../ui.mjs'

const facts = rows => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
// The first sentence carries the advice, so only that one is bold. A tip that marks its own words keeps them.
const tip = ({ tip, note = tip }) => {
  const [, first, rest] = !note.includes('<b>') && note.match(/^(.+?[.?!])( .+)$/) || [, '', note]
  return `<p class="tip">${first || !note.includes('<b>') ? `<b>${first || note}</b>${first ? rest : ''}` : note}</p>`
}
const status = e => `<p class="status">${e.status}</p>`
const help = (g, ui) => g.help ? ` ${ui.inside('mistakes', ...g.help)}` : ''
const sold = s => `<h2>${s[0]}</h2><p>${s[1]}</p>`

// Minutes after 18:00, so that 00:30 comes after 23:30.
const late = t => { const [h, m] = t.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m - 1080 }

export const layouts = {
  // A photo essay on black. The table compares the six places and is also the menu of the page.
  fireworks: (g, ui, { guide, shared }) => `<section class="fw-top"><figure>${ui.photo('red', '100vw', { first: true, tall: 'red-tall', name: g.id })}</figure><div class="wrap"><h1>${g.h1}</h1></div></section>
    <div class="wrap fw-intro"><div><p class="lead">${g.lead}</p>${author(guide, shared)}</div>
      <table class="glance"><caption class="sr">The six places compared</caption><thead><tr><th scope="col">Where</th><th scope="col">What you see</th><th scope="col">Be there</th></tr></thead>
      <tbody>${g.items.map(e => `<tr><th scope="row"><a href="#e${e.id}">${e.name}</a></th><td>${e.show}</td><td>${e.by}</td></tr>`).join('')}</tbody></table></div>
    <div class="wrap">${g.items.map(e => `<section class="place" id="e${e.id}"><figure>${ui.photo(e.photo, '(max-width:900px) 100vw, 800px')}</figure>
      <div><h2>${e.name}</h2>${ui.thai(e)}${facts([['Where', e.area], ['When', e.time], ['Entry', e.status]])}
      <p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></section>`).join('')}</div>
    <section class="across" id="e${g.aside.id}"><figure>${ui.photo(g.aside.photo, '100vw')}</figure>
      <div class="wrap"><h2>${g.aside.name}, ${g.aside.area}</h2>${ui.thai(g.aside)}<p>${g.aside.text}</p>${tip(g.aside)}${ui.actions(g.aside)}</div></section>
    <section class="crossing"><div class="wrap"><h2>${g.crossing[0]}</h2><p>${g.crossing[1]} ${ui.inside('mistakes', 'crossing', g.crossing[2])}</p></div></section>`,

  // Staggered pairs of squares.
  city: (g, ui) => `<div class="dusk"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}</p></div></div>
    <div class="wrap squares">${g.items.map((e, i) => `<article id="e${e.id}"><figure>${ui.photo(e.photo, '(max-width:640px) 100vw, (max-width:1280px) 46vw, 560px', { first: i < 2 })}</figure>
      <h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p>
      <p class="when"><b>${e.time}</b><span>${e.status}</span></p><p>${e.text}</p>${tip(e)}${ui.actions(e)}</article>`).join('')}</div>`,

  // Who is on the water at midnight, drawn to scale from 19:00 to 01:30, then the boats in order of departure.
  cruises: (g, ui) => {
    const from = late('19:00'), span = late('01:30') - from, pc = t => ((late(t) - from) / span * 100).toFixed(2) + '%'
    const rows = g.items.flatMap(e => e.sails.map(([a, b, n]) => ({ e, a, b, n: e.sails.length > 1 ? n.split(',')[0] : '' })))
    return `<figure class="river">${ui.photo('fleet', '100vw', { first: true, tall: 'fleet-tall', name: g.id })}</figure>
    <section class="water"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p>
      <div class="chart" style="--mid:${pc('00:00')}"><p class="mid" aria-hidden="true"><span>Midnight</span></p><ul>${rows.map(r => `<li><a href="#e${r.e.id}"><span class="boat">${r.e.name}${r.n ? `<small>${r.n}</small>` : ''}</span><span class="track" style="--a:${pc(r.a)};--b:${pc(r.b)}"><span class="bar"><span class="sr">Sails </span>${r.a}</span><span class="sr">, back at</span> <b>${r.b}</b></span></a></li>`).join('')}</ul></div></div></section>
    <div class="wrap boats">${g.items.map(e => `<article id="e${e.id}"><header><h2>${e.name}</h2><p class="where">${e.area}</p>${ui.thai(e)}<p class="price">${e.price} <small>per person</small></p></header>
      <div>${facts([...e.sails.map(([a, b, n]) => ['Sails', `${a}, back ${b}${n ? `<small>${n}</small>` : ''}`]), ['Check-in', e.checkin], ['Seats', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}</div>
    <div class="wrap duo"><figure>${ui.photo('deck', '(max-width:900px) 100vw, 560px')}</figure><div><h2>${g.where[0]}</h2><p>${g.where[1]}</p>${sold(g.sold)}<p>${ui.out('boats', g.sold[2], 'link')}</p></div></div>`
  },

  // From the top floor down. The lift panel is the menu of the page and lights up at the floor you are on.
  roofs: (g, ui) => `<div class="roof-top"><div class="wrap"><div><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p></div><figure>${ui.photo('rooftop', '(max-width:900px) 100vw, 46vw', { first: true, name: g.id })}</figure></div></div>
    <div class="wrap tower"><nav class="lift" data-track aria-label="Choose a floor"><ul>${g.items.map(e => `<li><a href="#e${e.id}" title="${e.name}"><span class="sr">Floor </span>${e.floor.split('–')[0]}<span class="sr">, ${e.name}</span></a></li>`).join('')}</ul></nav>
    <div class="floors">${g.items.map(e => `<article id="e${e.id}"${e.photo ? ' class="seen"' : ''}>${e.photo ? `<figure>${ui.photo(e.photo, '(max-width:900px) 100vw, 1060px')}</figure>` : ''}
      <p class="floor"><span class="sr">Floor </span>${e.floor}</p>
      <div><h2>${e.name}</h2><p class="where">${e.area}</p>${facts([['Price', e.price], ['Open', e.time], ['Tickets', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}
      <section class="gone">${sold(g.sold)}</section></div></div>`,

  // A festival poster made of names, then the night in order of doors.
  parties: (g, ui) => `<div class="poster"><div class="wrap"><h1>${g.h1}</h1><ul>${[46, 101, 59, 66, 52, 53, 60, 51, 64, 94].map(id => g.items.find(e => e.id === id)).map(e => `<li><a href="#e${e.id}">${e.name}</a></li>`).join('')}</ul></div></div>
    <div class="strip"><figure>${ui.photo('party', '(max-width:640px) 50vw, 33vw', { first: true })}</figure><figure>${ui.photo('disco', '(max-width:640px) 50vw, 33vw', { first: true, name: g.id })}</figure><figure>${ui.photo('party2', '33vw')}</figure></div>
    <div class="wrap lineup"><p class="lead">${g.lead}</p>${g.items.map(e => `<article id="e${e.id}"><p class="doors"><span class="sr">Doors </span>${e.time.replace('From ', '').split('–').map((t, i) => i ? `<small>until ${t}</small>` : t).join('')}</p>
      <div><h2>${e.name}</h2><p class="where">${e.area}</p>${e.photo ? `<figure>${ui.photo(e.photo, '(max-width:900px) 100vw, 640px')}</figure>` : ''}<p>${e.text}</p>${tip(e)}</div>
      <div class="buy"><p class="price">${e.price}</p>${status(e)}${ui.actions(e)}</div></article>`).join('')}</div>`,

  // A printed menu beside a laid table that stays in view.
  dinner: (g, ui) => `<div class="supper"><figure>${ui.photo('table', '(max-width:900px) 100vw, 44vw', { first: true, name: g.id })}</figure>
    <div class="menu-card"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
    ${g.items.map(e => `<article id="e${e.id}"><h2>${e.name}</h2><p class="where">${e.area}</p><p class="price">${e.price}</p><p class="hours">${e.time}</p><p>${e.text}</p>${tip(e)}${status(e)}${ui.actions(e)}</article>`).join('')}
    <section class="gone">${sold(g.sold)}</section></div></div>`,

  // One afternoon: a big hour and a big photo at a time.
  early: (g, ui) => `<div class="noon"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}</p></div></div>
    <nav class="hours-nav" data-track aria-label="Choose a time"><ol class="wrap">${g.items.map(e => `<li><a href="#e${e.id}">${e.start}<span>${e.name}</span></a></li>`).join('')}</ol></nav>
    <div class="day">${g.items.map((e, i) => `<article id="e${e.id}"><figure>${ui.photo(e.photo, '(max-width:900px) 100vw, 56vw', { first: i === 0, name: i === 1 && g.id })}</figure>
      <div><p class="hour" aria-hidden="true">${e.start}</p><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p>${facts([['When', e.time], ['Price', e.price], ['Places', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}</div>`,

  // What goes wrong on one side, what to do on the other.
  mistakes: (g, ui) => `<div class="after"><figure>${ui.photo('ride', '(max-width:900px) 100vw, 46vw', { first: true, name: g.id })}</figure><div><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
      <nav aria-label="On this page"><ol>${g.items.map(m => `<li><a href="#${m.id}">${m.short}</a></li>`).join('')}</ol></nav></div></div>
    <div class="wrap lessons">${g.items.map((m, i) => `<section id="${m.id}"><h2><span>${i + 1}</span>${m.name}</h2>
      <div class="wrong"><figure>${ui.photo(m.photo, '(max-width:900px) 100vw, 420px')}</figure><p>${m.risk}</p></div>
      <div class="instead"><h3>What to do instead</h3><p>${m.fix}</p>
      ${m.steps ? `<dl>${m.steps.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
      ${tip(m)}<p class="actions">${m.links.map(([k, label]) => k[0] === '#' ? ui.inside(k.slice(1), '', label) : ui.out(k, label, 'link')).join('')}</p></div></section>`).join('')}</div>`,
}

export const home = (guide, pages, ui) => `<section class="opening"><figure>${ui.photo('hero', '100vw', { first: true, tall: 'hero-tall' })}</figure>
    <div class="wrap"><h1>${guide.h1}</h1><div><p>${guide.lead}</p><p class="countdown" data-until="2027-01-01T00:00:00+07:00">Midnight in Bangkok is 17:00 UTC.</p></div></div></section>
  <section class="wrap choose" id="choose"><h2>${guide.choose}</h2><ul>${pages.map(p => `<li class="c-${p.id}"><a href="${ui.href(p.id)}"><figure>${ui.photo('cover-' + p.id, { cruises: '(max-width:1280px) 94vw, 1184px', fireworks: '(max-width:640px) 100vw, 680px' }[p.id] || '(max-width:640px) 50vw, 520px', { alt: '', name: p.id })}</figure><h3>${p.label}</h3><p>${p.caption}</p></a></li>`).join('')}</ul></section>
  <section class="clock"><div class="wrap"><h2>${guide.clockTitle}</h2>
    <div class="scenes" aria-hidden="true">${guide.clock.map(([t], i) => t === '00:00'
      ? `<video muted playsinline preload="none" width="720" height="1280" poster="img/burst-1080.webp" data-src="img/show.mp4"></video>`
      : ui.photo('hour-' + t.slice(0, 2), '(max-width:900px) 100vw, 520px', { alt: '' }).replace('<img ', i ? '<img ' : '<img class="on" ')).join('')}</div>
    <ol>${guide.clock.map(([t, text, id, hash, label]) => `<li${id ? '' : ' class="peak"'}><time>${t}</time><p>${text}${id ? ` ${ui.inside(id, hash, label)}` : ''}</p></li>`).join('')}</ol></div></section>
  <section class="wrap personal"><figure>${ui.photo('omri', '(max-width:900px) 100vw, 480px')}</figure><div><p class="hello">${guide.omri.hello}</p><h2>${guide.omri.title}</h2>${guide.omri.text.map(t => `<p>${t}</p>`).join('')}<p>${ui.inside('mistakes', '', guide.omri.link, 'button')}</p></div>
    <figure class="later">${ui.photo('tower', '(max-width:900px) 60vw, 340px')}<figcaption>${guide.omri.caption}</figcaption></figure></section>
  <section class="basics"><div class="wrap"><h2>${guide.basicsTitle}</h2><dl>${guide.basics.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>`
