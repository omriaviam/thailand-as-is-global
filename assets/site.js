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
// The clip loads when it comes into view, and stays a photo when motion or data is limited.
const clip = document.querySelector('video[data-src]')
if (clip && !matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData) {
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return clip.pause()
    if (!clip.src) clip.src = clip.dataset.src
    clip.play().catch(() => {})
  }).observe(clip)
}
const menu = document.querySelector('.menu')
addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false })
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus() } })
