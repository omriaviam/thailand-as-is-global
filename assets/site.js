// Small extras only. Every page reads and links correctly without this file.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches

// The countdown wheel: one light goes out every second, and the numbers sit in the hub.
const clock = document.querySelector('.countdown')
if (clock) {
  const until = Date.parse(clock.dataset.until), lights = document.querySelectorAll('.wheel .lights circle')
  const [d, h, m, s] = clock.querySelectorAll('b')
  const tick = () => {
    const left = Math.ceil((until - Date.now()) / 1000)
    if (left <= 0) { clock.classList.add('done'); lights.forEach(l => l.classList.remove('off')); return clock.querySelector('p').textContent = 'It’s 2027 in Bangkok. Happy New Year.' }
    const two = n => String(n).padStart(2, '0')
    d.textContent = Math.floor(left / 86400); d.parentElement.querySelector('i').textContent = left >= 86400 && left < 172800 ? 'day' : 'days'; h.textContent = two(Math.floor(left / 3600) % 24); m.textContent = two(Math.floor(left / 60) % 60); s.textContent = two(left % 60)
    lights.forEach((l, i) => l.classList.toggle('off', i >= (left % 60 || 60)))
    setTimeout(tick, 1000 - Date.now() % 1000)
  }
  clock.classList.add('live')
  tick()
}

// On 31 December the timeline marks the stop that comes next in Bangkok.
const stops = [...document.querySelectorAll('.evening li[data-at]')]
const next = Date.now() > Date.parse('2026-12-31T00:00:00+07:00') && stops.find(li => Date.parse(li.dataset.at) > Date.now())
if (next) next.classList.add('next')

// The clip loads when it comes into view, and stays a photo when motion or data is limited.
const clip = document.querySelector('video[data-src]')
if (clip && !calm && !navigator.connection?.saveData) {
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return clip.pause()
    if (!clip.src) clip.src = clip.dataset.src
    clip.play().catch(() => {})
  }).observe(clip)
}

// Rooftops: the lift follows you, and the lights come on at the floor you are reading.
const lift = document.querySelector('.lift')
if (lift) {
  const show = lift.querySelector('.display b'), list = lift.querySelector('ul')
  const floors = new Map([...lift.querySelectorAll('ul a')].map(a => [document.querySelector(a.hash), a]))
  document.querySelector('.floors').classList.add('dark')
  const io = new IntersectionObserver(all => {
    const e = all.find(e => e.isIntersecting)
    if (!e) return
    floors.forEach((a, el) => { el.classList.toggle('lit', el === e.target); a.toggleAttribute('aria-current', el === e.target) })
    const a = floors.get(e.target)
    show.textContent = a.firstChild.textContent
    list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2 })
  }, { rootMargin: '-45% 0px -54% 0px' })
  floors.forEach((a, el) => io.observe(el))
}

// Small screens: keep the current page in view in the bottom bar.
const here = document.querySelector('.tabs [aria-current]')
if (here) here.parentElement.scrollLeft = here.offsetLeft - here.parentElement.clientWidth / 2 + here.offsetWidth / 2
