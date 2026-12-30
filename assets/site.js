// The static links, text, time ranges and video controls work without this file.
const clock = document.querySelector('.countdown')
if (clock) {
  const until = Date.parse(clock.dataset.until)
  const digits = clock.querySelector('.digits')
  const toggle = clock.querySelector('.toggle')
  const fallback = clock.querySelector('p')
  const seconds = clock.querySelector('circle:last-child')
  const stops = [...document.querySelectorAll('[data-at]')]
  const showNext = now => {
    const next = now >= until - 86400000 && stops.find(el => Date.parse(el.dataset.at) > now)
    for (const el of stops) {
      if (el === next) el.setAttribute('aria-current','time')
      else el.removeAttribute('aria-current')
      el.querySelector('strong').hidden = el !== next
    }
  }
  let timer, paused = false, nextUpdate = 0
  function tick() {
    clearTimeout(timer)
    const now = Date.now()
    if (now >= nextUpdate) {
      showNext(now)
      nextUpdate = now - now % 60000 + 60000
    }
    const left = Math.ceil((until - now) / 1000)
    digits.hidden = paused || left <= 0
    fallback.hidden = !digits.hidden
    toggle.hidden = left <= 0
    if (left <= 0) fallback.textContent = 'It’s 2027 in Bangkok. Happy New Year.'
    if (!digits.hidden) {
      const parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60]
      digits.querySelectorAll('b').forEach((el,i) => {
        const value = String(parts[i]).padStart(i ? 2 : 1,'0')
        if (el.textContent !== value) el.textContent = value
      })
      digits.querySelector('i').textContent = parts[0] === 1 ? 'day' : 'days'
      seconds.style.strokeDasharray = (left % 60 || 60) + ' 60'
    }
    if (!document.hidden && now < Date.parse(stops.at(-1).dataset.at))
      timer = setTimeout(tick,digits.hidden ? nextUpdate - now : 1000 - now % 1000)
  }
  toggle.addEventListener('click',()=>{
    paused = !paused
    toggle.textContent = paused ? 'Show timer' : 'Hide timer'
    tick()
  })
  document.addEventListener('visibilitychange',()=>{nextUpdate = 0; tick()})
  tick()
  const video = document.querySelector('video')
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
    if (!entry.isIntersecting) video.pause()
  }).observe(video)
}

const header = document.querySelector('.site')
if ('ResizeObserver' in window) {
  new ResizeObserver(() => document.documentElement.style.setProperty('--bar-height',header.offsetHeight+'px')).observe(header)
}
const menu = document.querySelector('.chapters')
const lift = document.querySelector('.lift')
const button = lift?.querySelector('button')
function closePanels() {
  menu.open = false
  button?.setAttribute('aria-expanded','false')
}
document.addEventListener('keydown',event=>{
  if (event.key !== 'Escape') return
  if (menu.open) menu.querySelector('summary').focus()
  else if (button?.getAttribute('aria-expanded') === 'true') button.focus()
  closePanels()
})
document.addEventListener('click',event=>{
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
  if (lift && (!lift.contains(event.target) || event.target.closest('a'))) button.setAttribute('aria-expanded','false')
})
document.addEventListener('focusin',event=>{
  if (!menu.contains(event.target)) menu.open=false
  if (lift && !lift.contains(event.target)) button.setAttribute('aria-expanded','false')
})
if (lift) {
  const links = [...lift.querySelectorAll('a')]
  for (const link of links) link.addEventListener('click',()=>{
    const target = document.querySelector(link.hash)
    target.tabIndex = -1
    target.focus({preventScroll:true})
  })
  const floors = links.map(link=>document.querySelector(link.hash))
  button.hidden = false
  button.addEventListener('click',()=>{
    button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded') !== 'true'))
  })
  let current = -1, queued = false
  function update() {
    queued = false
    const line = Math.max(88,innerHeight * .33)
    const index = Math.max(0,floors.findLastIndex(el=>el.getBoundingClientRect().top <= line))
    if (index === current) return
    if (current >= 0) {
      links[current].removeAttribute('aria-current')
      floors[current].classList.remove('lit')
    }
    links[index].setAttribute('aria-current','location')
    floors[index].classList.add('lit')
    button.textContent = 'Floor ' + links[index].textContent
    current = index
  }
  function queue() {
    if (!queued) requestAnimationFrame(update)
    queued = true
  }
  addEventListener('scroll',queue,{passive:true})
  addEventListener('resize',queue)
  document.fonts.ready.then(queue)
  update()
}
const compare = document.querySelector('.compare')
if (compare) {
  const picks = [...compare.querySelectorAll('select')]
  const refresh = () => {
    for (const select of picks) {
      const other = picks.find(el => el !== select)
      for (const option of select.options) option.disabled = option.value === other.value
    }
    for (const {row,cells} of rows) {
      cells.forEach(el => el.hidden = true)
      for (const select of picks) {
        const cell = cells[Number(select.value)]
        cell.hidden = false
        row.append(cell)
      }
    }
    compare.querySelector('output').textContent = picks.map(el=>el.selectedOptions[0].textContent).join(' and ')
  }
  const rows = [...compare.querySelectorAll('tr')].map(row=>({row,cells:[...row.cells].slice(1)}))
  compare.addEventListener('change',refresh)
  compare.hidden = false
  refresh()
}

const filter = document.querySelector('.filter')
if (filter) {
  const select = filter.querySelector('select')
  const items = [...document.querySelectorAll('.schedule a')]
  const apply = ()=>{
    let count=0
    for (const a of items) {
      const end = Number(a.dataset.end)
      const show = {all:true,late:end>24,dawn:end===30,unknown:!end}[select.value]
      a.hidden = document.querySelector(a.hash).hidden = !show
      if (show) count++
    }
    document.querySelector('.lineup > figure').hidden = select.value !== 'all'
    filter.querySelector('output').value = count + ' of ' + items.length
  }
  select.addEventListener('change',apply)
  filter.hidden = false
  apply()
}
function showTarget() {
  const target = document.querySelector('.lineup article:target')
  if (!target) return
  if (target.hidden) {
    filter.querySelector('select').value='all'
    filter.querySelector('select').dispatchEvent(new Event('change'))
    target.scrollIntoView()
  }
  target.querySelector('details').open = true
}
addEventListener('hashchange',showTarget)
showTarget()

 
// Interactions are usable without this one-time entrance effect.
if (window.matchMedia('(prefers-reduced-motion:no-preference)').matches && 'IntersectionObserver' in window) {
  const entrance = new IntersectionObserver(entries => {
    for (const item of entries) {
      if (item.isIntersecting) {
        item.target.classList.add('revealed')
        entrance.unobserve(item.target)
      }
    }
  }, {rootMargin:'0px 0px -4% 0px'})
  document.querySelectorAll('.evening li, .floors article, .plan, .marquee, .schedule a').forEach(el => entrance.observe(el))
}
