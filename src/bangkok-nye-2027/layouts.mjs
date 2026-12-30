import { author, instagram } from '../ui.mjs'
import { fine } from './content.mjs'
import { boats, boat, scene } from './art.mjs'

const figure = (ui, key, caption='', sizes='(max-width:760px) 100vw, 560px', first=false) =>
  `<figure>${ui.photo(key,sizes,{first})}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`
const title = g => {
  const mark = {fireworks:'for free',city:'the city',cruises:'midnight',roofs:'top down',parties:'2027',dinner:'New Year’s Eve',early:'midnight',mistakes:'Bangkok'}[g.id]
  return g.h1.replace(mark, `<em>${mark}</em>`)
}
const start = (g,ui,key,caption,extra='',portrait=false) => `<header class="wrap start ${portrait?'portrait':''}">
  <div><p class="date">31 December 2026</p><h1>${title(g)}</h1><p class="lead">${g.lead}</p>
  ${g.help?ui.inside('mistakes',...g.help):''}${extra}</div>
  ${figure(ui,key,caption,['cruises','fireworks'].includes(g.id)?'100vw':portrait?'(max-width:760px) 100vw, 520px':'(max-width:760px) 100vw, 680px',true)}</header>`
const facts = rows => `<dl class="facts">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
const note = `<p class="fine">${fine}</p>`
const text = (e,ui) => `<p>${e.text}</p><p class="tip">${e.tip}</p>${ui.actions(e)}`
const deal = e => `<p class="deal"><b>${e.price}</b><span>${e.time}</span></p><p class="status">${e.status}</p>`
const sold = (g,ui) => `<aside class="sold"><h2>${g.sold[0]}</h2><p>${g.sold[1]}</p>${g.sold[2]?ui.out('boats',g.sold[2],'link'):''}</aside>`
const arrive = {2:'By 20:00',129:'By 20:00',3:'From 17:00',102:'From 17:00',128:'By 21:00',1:'Before 10:00'}
const captions = {
  khon:'Khon at Sanam Luang, from the archive. The MBK performance is a separate event.',
  onebangkok:'The towers seen from Benjakitti Forest Park, across from the venue.',
  fortress:'Phra Sumen Fort, Santi Chai Prakan Park.', asiatique:'Under the wheel at Asiatique, from the archive.',
  emdistrict:'Looking down on the EM District on a previous New Year’s Eve.',
  taksin:'Taksin Bridge from the river.', iconsiam:'The riverside plaza on a regular evening.',
  central:'The centralwOrld frontage, archive photograph.',siamsquare:'Siam Square by day.',
  paragon:'Outside Siam Paragon.',buddhaisawan:'Buddhaisawan Hall, National Museum Bangkok.',
  muaythai:'Rajadamnern Stadium, 2007. Archive photograph.',
  emquartier:'The gardens at EmQuartier.',gate:'Near ICONSIAM on a previous New Year’s Eve.',
  rooftop:'A Bangkok rooftop on a previous night. The view varies by venue.'
}
const hour=t=>{const [h,m]=t.split(':').map(Number);return (h<9?h+24:h)+m/60}
function chart(g){
  const river=g.id==='cruises',from=river?20:16,to=river?26:30
  const at=h=>((h-from)/(to-from)*100).toFixed(3)+'%'
  const ticks=Array.from({length:(to-from)/2+1},(_,i)=>from+i*2)
  return `<section class="wrap chart ${river?'river':'club'}" id="hours">
    <div class="marquee"><div><h2>${river?'On the water':'Who’s open when'}</h2>
    <p class="chart-key">${river?'Select a sailing to see where to board.':'Select a party for entry details. A single dot means the end time is unknown.'}</p></div>
    ${scene(river)}</div>${note}${river ? '' : `<div class="filter" hidden><label for="when">Show parties</label><select id="when">
    <option value="all">All hours</option><option value="late">Open past midnight</option>
    <option value="dawn">Open until 06:00</option><option value="unknown">No end time listed</option>
    </select><output aria-live="polite"></output></div>`}<div class="schedule" style="--mid:${at(24)}">
    <div class="axis-wrap" aria-hidden="true"><div class="axis">${ticks.map(h=>`<span class="${h===24?'midnight':''}" style="left:${at(h)}">${String(h%24).padStart(2,'0')}:00</span>`).join('')}</div></div>
    ${g.items.map(e=>{
      const [a,b]=river?e.sails[0]:e.time.replace('From ','').split('–')
      return `<a href="#e${e.id}" data-end="${b ? hour(b) : ''}"><span class="event">${e.name}${river?`<small>${e.area}</small>`:''}</span>
      <span class="times">${a}${b?' – '+b:'<small>No end time listed</small>'}</span>
      <span class="lane" aria-hidden="true"><i class="${b?'range':'point'}" style="left:${at(hour(a))};right:${b?at(to-hour(b)+from):'auto'}" ></i></span>
      <span class="cost">${e.price}</span></a>`
    }).join('')}</div></section>`
}

function compare(ships) {
  const fields = [
    ['Pier',e=>e.area], ['Check-in',e=>e.checkin||'Check with the operator'],
    ['Sails',e=>e.sails[0][0]],['Back',e=>e.sails[0][1]],
    ['Per person',e=>e.price],['Status at check',e=>e.status]
  ]
  return `<details class="compare wrap" hidden><summary>Compare two sailings</summary>
    <div class="pair">${[0,1].map(i=>`<label>Boat ${i+1}<select>
      ${ships.map((e,j)=>`<option value="${j}"${i===j?' selected':''}>${e.name}</option>`).join('')}
    </select></label>`).join('')}</div>
    <table><caption class="sr">Sailing details for the selected boats</caption><thead><tr><th>Boat</th>${ships.map(e=>`<th scope="col"><a href="#e${e.id}">${e.name}</a></th>`).join('')}</tr></thead>
    <tbody>${fields.map(([label,fn])=>`<tr><th scope="row">${label}</th>${ships.map(e=>`<td>${fn(e)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <output class="sr" aria-live="polite"></output></details>`
}

export const layouts = {
  fireworks: (g,ui,{guide,shared})=>`${start(g,ui,'bridgeview','The view from Taksin Bridge as 2020 began.', '<a class="link" href="#arrival">When to arrive</a>')}
    <div class="wrap preface">${author(guide,shared)}${ui.inside('mistakes','crossing','Crossing the river before 23:20')}</div>
    <nav class="wrap board" id="arrival" aria-label="Arrival times"><h2>When to arrive</h2>
    <ul>${[1,3,102,2,129,128].map(id=>`<li><a href="#e${id}"><b>${arrive[id]}</b>${g.items.find(e=>e.id===id).name}</a></li>`).join('')}</ul></nav>
    <div class="wrap places">${g.items.map(e=>`<article id="e${e.id}">${figure(ui,e.photo,captions[e.photo])}
    <div><h2>${e.name}</h2>${ui.thai(e)}${facts([['Where',e.area],['When',e.time],['Entry',e.status]])}${text(e,ui)}</div></article>`).join('')}</div>
    <section class="night across" id="e${g.aside.id}"><div class="wrap">${figure(ui,g.aside.photo,'Wat Arun seen from across the river.','(max-width:1200px) 100vw, 1200px')}
    <div><h2>${g.aside.name}, ${g.aside.area}</h2>${ui.thai(g.aside)}${text(g.aside,ui)}</div></div></section>
    <section class="wrap crossing"><h2>${g.crossing[0]}</h2><p>${g.crossing[1]}</p>${ui.inside('mistakes','crossing',g.crossing[2],'button')}</section>`,

  city: (g,ui)=>{
    const entry=(e,quiet=false)=>{
      const tag=quiet?'h3':'h2'
      return `<article id="e${e.id}">${figure(ui,e.photo,captions[e.photo],quiet?'(max-width:760px) 100vw, 380px':undefined,e.id===78)}
      <div><${tag}>${e.name}</${tag}>${ui.thai(e)}<p class="where">${e.area}</p><p class="status">${e.time} · ${e.status}</p>${text(e,ui)}</div></article>`
    }
    return `<header class="wrap city-intro"><div><p class="date">31 December 2026</p><h1>${title(g)}</h1><p class="lead">${g.lead}</p>
    <p class="actions"><a class="link" href="#e78">Concerts &amp; street parties</a><a class="link" href="#quiet">A quieter midnight</a></p></div>
      ${figure(ui,'asiatique','Under the wheel at Asiatique, from the archive.','(max-width:760px) 100vw, 620px',true)}</header>
    <div class="wrap plaza">${g.items.slice(0,7).map(e=>entry(e)).join('')}</div>
    <section class="night calm" id="quiet"><div class="wrap"><h2>Prayers, a gong and a quieter midnight</h2>
    <div class="temples">${g.items.slice(7).map(e=>entry(e,true)).join('')}</div></div></section>`
  },

  cruises: (g,ui)=>`${start(g,ui,'fleet','The Chao Phraya on a previous New Year’s Eve.',`<p>${ui.inside('early','e99','Back before midnight? See dinner cruises')}</p>`)}
    ${chart(g)}${compare(g.items)}<div class="wrap boats">${g.items.map(e=>`${e.id===148?figure(ui,'earlyboat','From the dinner table, the lights of ICONSIAM across the water.','(max-width:760px) 100vw, 520px'):''}<article id="e${e.id}">
    <div><h2>${e.name}</h2><p class="where">${e.area}</p>${ui.thai(e)}
    <figure class="plan"><span class="deck-label">${boats[e.id][0]}</span>${boat(e.id)}
    <figcaption><b>${e.status}</b><br>${boats[e.id][1]} Illustration, not to scale.</figcaption></figure></div>
    <div>${e.sails.map(([a,b,n])=>facts([['Sails',a],['Back',b]])+(n?`<small>${n}</small>`:'')).join('')}
    ${e.checkin?`<p>Check-in <b>${e.checkin}</b></p>`:''}<p class="deal"><b>${e.price}</b> per person</p>${text(e,ui)}</div></article>`).join('')}
    <section class="moored"><div><h2>${g.where[0]}</h2><p>${g.where[1]}</p></div>${sold(g,ui)}</section>
    <section class="sooner"><h2>${g.sooner[0]}</h2><p>${g.sooner[1]}</p>${ui.inside(...g.sooner.slice(2),'button')}</section></div>`,

  roofs: (g,ui)=>`${start(g,ui,'rooftop','A Bangkok rooftop party from the archive. Each stop below is a different venue.', '<p><a class="link" href="#tower">Choose a floor</a></p>',true)}
    <div class="wrap">${note}</div>
    <div class="wrap tower" id="tower"><nav class="lift" aria-label="Choose a floor">
    <button type="button" hidden aria-controls="levels" aria-expanded="false">Choose a floor</button><div class="roofline" aria-hidden="true"><svg viewBox="0 0 76 48"><path d="M4 48V37H14V20H23V14H36V1H39V14H53V20H62V37H72V48Z" fill="currentColor"/><path d="M18 27H58M18 32H58M8 43H68" stroke="#7ca19f" stroke-width="2"/></svg></div>
    <ul id="levels">${g.items.map(e=>`<li><a href="#e${e.id}"><span class="windows" aria-hidden="true"></span><b>${e.floor}</b> ${e.name}</a></li>`).join('')}</ul></nav>
    <div class="floors">${g.items.map(e=>`<article id="e${e.id}"><div class="floor"><small>Floor</small>${e.floor}</div>
    <div><h2>${e.name}</h2><p class="where">${e.area}</p>${deal(e)}${text(e,ui)}${e.name==='Mahanakhon'?figure(ui,'mahanakhon','Mahanakhon from the city.','320px'):''}</div></article>`).join('')}
    ${sold(g,ui)}</div></div>`,

  parties: (g,ui)=>`<div class="night">${start(g,ui,'disco','New Year’s Eve from the archive. Individual venues are listed below.', '<a class="link" href="#hours">Find a party by time</a>',true)}</div>
    ${chart(g)}<div class="wrap lineup">${g.items.map((e,i)=>`${i===Math.floor(g.items.length/2)?figure(ui,'party','New Year 2026, from the archive.','(max-width:760px) 100vw, 900px'):''}<article id="e${e.id}">
    <div><h2>${e.name}</h2><p class="where">${e.area}</p></div><div>${deal(e)}
    <p class="restriction">${e.tip}</p>
    <details><summary>Event details<span class="sr"> for ${e.name}</span></summary><p>${e.text}</p></details>${ui.actions(e)}</div></article>`).join('')}
    <a class="link" href="#hours">Back to opening hours</a></div>`,

  dinner:(g,ui)=>`${start(g,ui,'table','A riverside dinner on New Year’s Eve, from the archive.', '<a class="link" href="#menus">Compare seven tables</a>',true)}
    <div class="wrap dining" id="menus">
    <nav class="menu-list" aria-label="Dinner times and prices"><h2>Seven tables</h2>
      ${g.items.map(e=>`<a href="#e${e.id}"><b>${e.name}</b><span>${e.time}</span><strong>${e.price}</strong></a>`).join('')}
    </nav>${note}
    ${g.items.map(e=>`<article id="e${e.id}"><div><h2>${e.name}</h2><p class="where">${e.area}</p><p class="deal"><b>${e.price}</b><span>${e.time}</span></p></div>
    <div><p class="status">${e.status}</p>${text(e,ui)}</div></article>`).join('')}${sold(g,ui)}</div>`,

  early: (g,ui)=>`<header class="wrap day"><div class="dusk"><div><p class="date">31 December 2026</p><h1>${title(g)}</h1><p class="lead">${g.lead}</p>
    </div>${figure(ui,'taksin','Taksin Bridge at dusk.','(max-width:760px) 100vw, 610px',true)}</div>
    <nav aria-label="Choose a time">${[['Morning',0,2],['Afternoon',2,7],['Evening',7,10]].map(([label,a,b])=>`<div><h2>${label}</h2>${g.items.slice(a,b).map(e=>`<a href="#e${e.id}"><b>${e.start}</b>${e.name}</a>`).join('')}</div>`).join('')}</nav>${note}</header>
    ${g.items.map((e,i)=>`<article class="sky ${i>=7?'night':i>=2?'warm':''}" id="e${e.id}"><div class="wrap">
    <div class="hour">${e.start}</div>
    <div><h2>${e.name}</h2>${ui.thai(e)}<p class="where">${e.area}</p>${facts([['When',e.time],['Price',e.price],['Places',e.status]])}${text(e,ui)}</div>
    ${captions[e.photo]?figure(ui,e.photo,captions[e.photo]):''}</div></article>`).join('')}`,

  mistakes:(g,ui)=>`${start(g,ui,'gate',captions.gate,'<a class="link" href="#lessons">See all eight</a>',true)}
    <nav id="lessons" class="wrap lessons" aria-label="On this page"><ol>${g.items.map(m=>`<li><a href="#${m.id}">${m.short}</a></li>`).join('')}</ol></nav>
    <div class="wrap road">${g.items.map((m,i)=>`<section id="${m.id}"><div><span class="step">${i+1}</span><h2>${m.name}</h2>
    ${figure(ui,({gate:'ticket',boatnight:'earlyboat'})[m.photo]||m.photo,({
      iconsiam:'A queue slip from a previous visit.',booking:'Riverside party, from the archive.',cruise:'Dinner opposite ICONSIAM. The sailing in this archive photo is unidentified.',rooftop:'A Bangkok rooftop party, from the archive.'
      })[m.id]||'','(max-width:760px) 92vw, 440px')}
      ${m.id==='rooftop'?'<dl class="cutoff"><div><dt>Free flow ends</dt><dd>00:00</dd></div><div><dt>Party ends</dt><dd>01:00</dd></div></dl>':''}</div>
    <div><p>${m.risk}</p><h3>What to do instead</h3><p>${m.fix}</p>
    ${m.steps?facts(m.steps):''}<p class="tip">${m.note}</p><p class="actions">${m.links.map(([k,label])=>k[0]==='#'?ui.inside(k.slice(1),'',label):ui.out(k,label,'link')).join('')}</p></div></section>`).join('')}</div>`
}

export const home = (g,pages,ui)=>`<header class="opening wrap night"><div class="headline"><p class="date">${g.date}</p>
  <h1>${g.h1.replace(' in ', ' <em>in ')}</em></h1></div>
  ${figure(ui,'hero','Chao Phraya, 2013. Photo by Nik Cyclist.','(max-width:760px) 100vw, 78vw',true)}
  <div class="open-copy"><p class="lead">${g.lead}</p><div class="actions"><a href="#choose" class="button">Choose your night</a><a class="link" href="#evening">See the timeline</a></div>
  <div class="countdown" data-until="2027-01-01T00:00:00+07:00"><p>Midnight in Bangkok is 17:00 UTC.</p>
    <div class="digits" role="timer" aria-label="Time to midnight in Bangkok" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle cx="24" cy="24" r="21" pathLength="60"/></svg>
    <div><span><b></b> <i>days</i></span> <span><b></b> hours</span> <span><b></b> min</span> <span><b></b> sec</span><small>until midnight in Bangkok</small></div></div>
    <button class="toggle" type="button" hidden>Hide timer</button></div></div></header>
  <section class="wrap personal"><div>${figure(ui,'omri','','(max-width:760px) 32vw, 200px')}<div><p>${g.omri.hello}</p>${instagram()}</div></div>
    <div><h2>“${g.omri.title}”</h2>${g.omri.text.map(t=>`<p>${t}</p>`).join('')}${ui.inside('mistakes','',g.omri.link)}</div></section>
  <section class="wrap choose" id="choose"><h2>${g.choose}</h2>
    <div class="index">${figure(ui,'bridgeview','Looking towards ICONSIAM from Taksin Bridge, 2020.')}
    <nav aria-label="Choose your night">${pages.map(p=>`<a href="${ui.href(p.id)}"><b>${p.label}</b><span>${p.caption}</span></a>`).join('')}</nav></div></section>
  <section class="night" id="evening"><div class="wrap evening"><h2>${g.clockTitle}</h2><ol>
    ${g.clock.map(([t,body,id,hash,label])=>{
      const at=`${t<'09:00'?'2027-01-01':'2026-12-31'}T${t}:00+07:00`
      return `<li data-at="${at}"><time datetime="${at}">${t}</time><div><strong hidden>Next up</strong><p>${body}</p>
        ${id?ui.inside(id,hash,label):`<video muted playsinline controls preload="none" width="720" height="1280" poster="img/burst-1080.webp" src="img/show.mp4" aria-label="Fireworks above the river in Bangkok"></video><a class="link" href="img/show.mp4">Open the fireworks clip</a>`}</div></li>`
    }).join('')}</ol></div></section>
  <section class="wrap basics"><h2>${g.basicsTitle}</h2>${facts(g.basics)}</section>`

const next={fireworks:'city',city:'early',early:'cruises',cruises:'dinner',dinner:'roofs',roofs:'parties',parties:'mistakes',mistakes:'fireworks'}
export const onward=(page,pages,ui)=>{
  const p=pages.find(item=>item.id===next[page.id])
  return `<nav class="wrap onward" aria-label="Next chapter"><span>Keep reading</span>${ui.inside(p.id,'',p.label+' · '+p.caption)}</nav>`
}
