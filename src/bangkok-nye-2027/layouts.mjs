// One layout per category. Each gets (page, ui) and returns the inside of <main>. Items keep the anchor #e{id} used by the Hebrew guide.
import { author } from '../ui.mjs'

const facts = (e, rows) => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
const tip = e => `<p class="tip">${e.tip}</p>`
const status = e => `<p class="status">${e.status}</p>`
const help = (g, ui) => g.help ? ` ${ui.inside('mistakes', ...g.help)}` : ''
const sold = (s, extra = '') => `<h2>${s[0]}</h2><p>${s[1]}</p>${extra}`

export const cards = (pages, ui, cls, sizes) => `<ul class="cards ${cls}">${pages.map(p => `<li><a href="${ui.href(p.id)}">${ui.photo('card-' + p.id, sizes, { alt: '' })}<b>${p.label}</b><span>${p.caption}</span></a></li>`).join('')}</ul>`

export const layouts = {
  // A photo essay in one reading column, with the author and a list of places beside it.
  fireworks: (g, ui, { guide, shared }) => `<div class="wrap article"><article>
    <h1>${g.h1}</h1><p class="lead">${g.lead}</p>
    <figure>${ui.photo('bridgeview', '(max-width:800px) 100vw, 720px', { first: true })}<figcaption>ICONSIAM’s fireworks from Taksin Bridge, as 2020 began</figcaption></figure>
    ${g.items.map((e, i) => `<section class="place" id="e${e.id}"><h2>${i + 1}. ${e.name}</h2>${ui.thai(e)}
      <figure>${ui.photo(e.photo, '(max-width:800px) 100vw, 720px')}</figure>
      ${facts(e, [['Where', e.area], ['When', e.time], ['Entry', e.status]])}
      <p>${e.text}</p>${tip(e)}${ui.actions(e)}</section>`).join('')}
    <section class="place across" id="e${g.aside.id}"><h2>${g.aside.name}, ${g.aside.area}</h2>${ui.thai(g.aside)}
      <figure>${ui.photo(g.aside.photo, '(max-width:800px) 100vw, 720px')}</figure><p>${g.aside.text}</p>${tip(g.aside)}${ui.actions(g.aside)}</section>
    <section class="panel"><h2>${g.crossing[0]}</h2><p>${g.crossing[1]}</p><p>${ui.inside('mistakes', 'crossing', g.crossing[2])}</p></section>
  </article>
  <div class="side">${author(guide, shared)}<nav class="contents" aria-label="On this page"><h2>On this page</h2><ol>${g.items.map(e => `<li><a href="#e${e.id}">${e.name}</a></li>`).join('')}</ol></nav></div></div>`,

  // Squares, so square photos.
  city: (g, ui) => `<div class="band"><div class="wrap"><h1>${g.h1}</h1><p class="lead">${g.lead}</p></div></div>
    <div class="wrap squares">${g.items.map((e, i) => `<article id="e${e.id}">${ui.photo(e.photo, '(max-width:640px) 100vw, (max-width:1000px) 50vw, 370px', { first: i < 3 })}
      <header><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p></header>
      <p class="when"><b>${e.time}</b> ${e.status}</p><div><p>${e.text}</p>${tip(e)}</div>${ui.actions(e)}</article>`).join('')}</div>`,

  // A pier timetable in order of departure. It needs no photo of each boat.
  cruises: (g, ui) => `<figure class="wide">${ui.photo('fleet', '100vw', { first: true })}</figure>
    <div class="wrap centred"><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p></div>
    <div class="wrap"><div class="departures"><div class="heads" aria-hidden="true"><span>Sails</span><span>Back</span><span>Boat and pier</span><span>On board</span><span>Per person</span></div>
    ${g.items.map(e => `<article id="e${e.id}"><div class="times">${e.sails.map(([a, b, n]) => `<p><span class="sr">Sails </span><b>${a}</b><span class="sr">, back </span><b class="back">${b}</b>${n ? `<small>${n}</small>` : ''}</p>`).join('')}</div>
      <header><h2>${e.name}</h2><p>${e.area}</p>${ui.thai(e)}<p class="checkin"><b>Check-in</b> ${e.checkin}</p></header>
      <div class="about">${status(e)}<p>${e.text}</p>${tip(e)}</div>
      <div class="buy"><p class="price">${e.price}</p>${ui.actions(e)}</div></article>`).join('')}</div></div>
    <div class="wrap duo"><figure>${ui.photo('deck', '(max-width:800px) 100vw, 460px')}</figure><div><h2>${g.where[0]}</h2><p>${g.where[1]}</p>${sold(g.sold, `<p>${ui.out('boats', g.sold[2], 'link')}</p>`)}<h2>${g.sooner[0]}</h2><p>${g.sooner[1]}</p><p>${ui.inside(...g.sooner.slice(2))}</p></div></div>`,

  // From the top floor down, with the building's lift panel as the page's own menu.
  roofs: (g, ui) => `<div class="wrap split"><div><h1>${g.h1}</h1><p class="lead">${g.lead}${help(g, ui)}</p></div><figure>${ui.photo('rooftop', '(max-width:800px) 100vw, 520px', { first: true })}</figure></div>
    <div class="wrap tower"><nav class="lift" aria-label="Choose a floor"><ul>${g.items.map(e => `<li><a href="#e${e.id}" title="${e.name}">${e.floor}<span class="sr"> ${e.name}</span></a></li>`).join('')}</ul></nav>
    <div class="floors">${g.items.map(e => `<article id="e${e.id}"${e.photo ? ' class="seen"' : ''}><p class="floor"><span class="sr">Floor </span>${e.floor}</p>
      <div><h2>${e.name}</h2><p class="where">${e.area}</p><p class="deal"><b>${e.price}</b><span>${e.time}</span></p>${status(e)}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div>
      ${e.photo ? `<figure>${ui.photo(e.photo, '(max-width:800px) 100vw, 300px')}</figure>` : ''}</article>`).join('')}
      <section class="panel">${sold(g.sold)}</section></div></div>`,

  // A festival poster, then the line-up in order of doors.
  parties: (g, ui) => `<div class="poster"><div class="wrap"><h1>${g.h1}</h1><ul>${[46, 101, 59, 66, 52, 142, 53, 60, 51, 144, 64, 143, 94, 141, 140].map(id => g.items.find(e => e.id === id)).map(e => `<li><a href="#e${e.id}">${e.name}</a></li>`).join('')}</ul></div></div>
    <div class="wrap triptych">${['party', 'disco', 'party2'].map(k => `<figure>${ui.photo(k, '(max-width:800px) 60vw, 380px', { first: true })}</figure>`).join('')}</div>
    <div class="wrap centred"><p class="lead">${g.lead}</p></div>
    <div class="wrap lineup">${g.items.map(e => `<article id="e${e.id}"><p class="doors"><span class="sr">Doors </span>${e.time.replace('From ', '').split('–').map((t, i) => i ? `<small>until ${t}</small>` : t).join('')}</p>
      <div><h2>${e.name}</h2><p class="where">${e.area}</p>${e.photo ? `<figure>${ui.photo(e.photo, '(max-width:800px) 100vw, 560px')}</figure>` : ''}<p>${e.text}</p>${tip(e)}</div>
      <div class="buy"><p class="price">${e.price}</p>${status(e)}${ui.actions(e)}</div></article>`).join('')}</div>`,

  // A printed menu next to a laid table.
  dinner: (g, ui) => `<div class="wrap table"><figure>${ui.photo('table', '(max-width:900px) 100vw, 520px', { first: true })}</figure>
    <div class="menu-card"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
    ${g.items.map(e => `<article id="e${e.id}"><h2>${e.name}</h2><p class="where">${e.area}</p><p class="leader"><span>${e.time}</span><i></i><b>${e.price}</b></p>${status(e)}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</article>`).join('')}
    <section>${sold(g.sold)}</section></div></div>`,

  // One afternoon, hour by hour.
  early: (g, ui) => `<div class="wrap hours"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
      <nav aria-label="Choose a time"><ol>${g.items.map(e => `<li><a href="#e${e.id}"><b>${e.start}</b>${e.area.split(',')[0]}</a></li>`).join('')}</ol></nav></div>
    <div class="day">${g.items.map((e, i) => `<article class="wrap" id="e${e.id}"><figure>${ui.photo(e.photo, '(max-width:800px) 100vw, 600px', { first: i === 0 })}</figure>
      <div><p class="hour" aria-hidden="true">${e.start}</p><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p>${facts(e, [['When', e.time], ['Price', e.price], ['Places', e.status]])}<p>${e.text}</p>${tip(e)}${ui.actions(e)}</div></article>`).join('')}</div>`,

  mistakes: (g, ui) => `<div class="wrap split"><div><h1>${g.h1}</h1><p class="lead">${g.lead}</p>
      <nav class="contents" aria-label="On this page"><ol>${g.items.map(m => `<li><a href="#${m.id}">${m.short}</a></li>`).join('')}</ol></nav></div>
      <figure>${ui.photo('omri', '(max-width:800px) 100vw, 520px', { first: true })}</figure></div>
    <div class="wrap lessons">${g.items.map((m, i) => `<section id="${m.id}"><h2>${i + 1}. ${m.name}</h2><figure>${ui.photo(m.photo, '(max-width:800px) 100vw, 340px')}</figure>
      <div><p>${m.risk}</p><h3>What to do instead</h3><p>${m.fix}</p>
      ${m.steps ? `<dl>${m.steps.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
      <p class="tip">${m.note}</p><p class="actions">${m.links.map(([k, label]) => k[0] === '#' ? ui.inside(k.slice(1), '', label) : ui.out(k, label, 'link')).join('')}</p></div></section>`).join('')}</div>`,
}

export const home = (guide, pages, ui) => `<div class="wrap opening"><figure>${ui.photo('hero', '(max-width:800px) 100vw, 1180px', { first: true })}</figure>
    <div class="card"><p class="date">${guide.date}</p><h1>${guide.h1}</h1><p>${guide.lead}</p><p class="countdown" data-until="2027-01-01T00:00:00+07:00">Midnight in Bangkok is 17:00 UTC.</p></div></div>
  <section class="wrap choose" id="choose"><h2>${guide.choose}</h2>${cards(pages, ui, 'circles', '(max-width:640px) 44vw, 250px')}</section>
  <section class="clock"><div class="wrap"><figure><video muted loop playsinline preload="none" width="720" height="1280" poster="img/burst-1080.webp" data-src="img/show.mp4" aria-label="Fireworks over the river in Bangkok on New Year’s Eve"></video></figure>
    <div><h2>${guide.clockTitle}</h2><ol>${guide.clock.map(([t, text, id, hash, label]) => `<li${id ? '' : ' class="peak"'}><time>${t}</time><p>${text}${id ? ` ${ui.inside(id, hash, label)}` : ''}</p></li>`).join('')}</ol></div></div></section>
  <section class="wrap personal"><figure>${ui.photo('omri', '(max-width:800px) 100vw, 560px')}</figure><div class="card"><p class="hello">${guide.omri.hello}</p><h2>${guide.omri.title}</h2>${guide.omri.text.map(t => `<p>${t}</p>`).join('')}<p>${ui.inside('mistakes', '', guide.omri.link, 'button')}</p></div></section>
  <section class="wrap basics"><h2>${guide.basicsTitle}</h2><dl>${guide.basics.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`

export const onward = (page, pages, ui) => {
  const i = pages.findIndex(p => p.id === page.id)
  return `<section class="onward"><div class="wrap"><h2>Where next?</h2>${cards([1, 2, 3, 4].map(n => pages[(i + n) % pages.length]), ui, 'row', '(max-width:640px) 44vw, 270px')}</div></section>`
}
