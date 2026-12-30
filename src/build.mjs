// Builds the guides as plain HTML. No dependencies: node src/build.mjs
// FLAT=1 writes links with index.html at the end, for hosts and file viewers that don't resolve folders.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { shell, helpers, onward } from './ui.mjs'

export const repo = fileURLToPath(new URL('../', import.meta.url))
const site = 'https://omriaviam.github.io/thailand-as-is-global/'
const file = process.env.FLAT ? 'index.html' : ''
const read = p => readFileSync(repo + p, 'utf8')
const hash = p => createHash('sha256').update(readFileSync(repo + p)).digest('hex').slice(0, 10)

export async function build(slug) {
  const { guide, pages, fine } = await import(`./${slug}/content.mjs`)
  const { layouts, home } = await import(`./${slug}/layouts.mjs`)
  const photos = JSON.parse(read(`src/${slug}/photos.json`))
  const urls = JSON.parse(read(`src/${slug}/links.json`))
  const css = hash('assets/system.css'), js = hash('assets/site.js')
  const render = page => {
    const ctx = { root: page.id ? '../' : './', file, photos, urls, used: new Set() }
    const ui = helpers(ctx)
    const priced = !['', 'fireworks', 'city', 'mistakes'].includes(page.id)
    const body = page.id
      ? layouts[page.id](page, ui, { guide, shared: ctx.root + '../../assets/' }) + (priced ? `<p class="fine wrap"><span>${fine}</span></p>` : '') + onward(page, ui)
      : home(guide, pages, ui)
    const dir = `guides/${slug}/${page.id ? page.id + '/' : ''}`
    mkdirSync(repo + dir, { recursive: true })
    writeFileSync(repo + dir + 'index.html', shell({ guide, page, nav: pages, body, ctx, css, js, site }).replace(/\n\s+/g, '\n'))
  }
  const share = { fireworks: 'red-2400.webp', city: 'paragon-960.webp', cruises: 'fleet-1672.webp', roofs: 'rooftop-1080.webp', parties: 'disco-960.webp', dinner: 'table-941.webp', early: 'khon-1180.webp', mistakes: 'cover-mistakes-1400.webp' }
  render({ id: '', title: guide.title, description: guide.description, h1: guide.h1, over: true, share: 'hero-2400.webp' })
  pages.forEach(p => render({ ...p, share: share[p.id] }))
  return pages.length + 1
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(await build('bangkok-nye-2027'), 'pages built')
