// Small extras only. Every page reads and links correctly without this file.
const midnight = document.querySelector('.countdown')
if (midnight) {
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
  const tick = () => {
    const left = Math.ceil((Date.parse(midnight.dataset.until) - Date.now()) / 60000)
    if (left <= 0) return midnight.textContent = 'It’s 2027 in Bangkok. Happy New Year.'
    const d = Math.floor(left / 1440), h = Math.floor(left / 60) % 24, m = left % 60
    midnight.textContent = `${d ? plural(d, 'day') + ', ' : ''}${d || h ? plural(h, 'hour') + ' and ' : ''}${plural(m, 'minute')} to midnight in Bangkok`
    setTimeout(tick, 60000 - Date.now() % 60000)
  }
  tick()
}

// The clip loads when its hour comes up, and stays a photo when motion or data is limited.
const clip = document.querySelector('video[data-src]')
const play = on => {
  if (!clip || matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData) return
  if (!on) return clip.pause()
  if (!clip.src) clip.src = clip.dataset.src
  clip.play().catch(() => {})
}

// Calls back with the index of the element crossing a line on the screen (a share of its height), or -1 above and below them all.
const follow = (items, line, callback) => {
  const io = new IntersectionObserver(list => callback(items.indexOf(list.find(e => e.isIntersecting)?.target)), { rootMargin: `-${line}% 0% -${99 - line}%` })
  items.forEach(i => io.observe(i))
}

// The evening clock: the photo follows the hour being read.
const scenes = document.querySelector('.scenes')
if (scenes) follow([...document.querySelectorAll('.clock li')], matchMedia('(max-width:900px)').matches ? 68 : 42, n => {
  if (n < 0) return
  [...scenes.children].forEach((s, i) => s.classList.toggle('on', i === n))
  play(scenes.children[n] === clip)
})

// Lift panel and hour bar: mark where the reader is.
const track = document.querySelector('[data-track]')
if (track) {
  const links = [...track.querySelectorAll('a')], list = links[0].closest('ul,ol')
  follow(links.map(a => document.querySelector(a.hash)), 35, n => {
    links.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    if (n >= 0 && list.scrollWidth > list.clientWidth) list.scrollTo({ left: links[n].offsetLeft - list.clientWidth / 2 + 22, behavior: 'smooth' })
  })
}

// The header comes back when the reader scrolls up. Pages with their own sticky menu keep that one instead.
const header = document.querySelector('.site'), menu = header.querySelector('.menu')
if (!track) {
  let last = scrollY
  addEventListener('scroll', () => {
    const y = scrollY
    if (menu.open || Math.abs(y - last) < 6) return
    if (y < 90) header.classList.remove('back', 'show', 'ready')
    else if (y > 500 && !header.classList.contains('back')) { header.classList.add('back'); requestAnimationFrame(() => header.classList.add('ready')) }
    header.classList.toggle('show', y < last)
    last = y
  }, { passive: true })
}

menu.addEventListener('toggle', () => document.documentElement.style.overflow = menu.open ? 'hidden' : '')
addEventListener('click', e => { if (!menu.contains(e.target) || e.target.closest('.menu a')) menu.open = false })
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus() } })
