// Self-check after a build: node src/check.mjs
// 1. Every number in facts.json (price, time, age, floor, quota, exit) appears in the matching item, and the other way round.
// 2. Every internal link, anchor and image exists, ids are unique, every page has one h1.
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { repo } from './build.mjs'
import { guide, pages } from './bangkok-nye-2027/content.mjs'

const slug = 'bangkok-nye-2027', facts = JSON.parse(readFileSync(repo + `src/${slug}/facts.json`, 'utf8'))
let bad = 0
const fail = (...m) => { bad++; console.log('✗', ...m) }

const skip = ['id', 'photo', 'link', 'related', 'help', 'more', 'start', 'short', 'links', 'book', 'th', 'by', 'show']
const words = o => Object.entries(o).filter(([k]) => !skip.includes(k)).map(([, v]) => [v].flat(3).join(' ')).join(' ')
const numbers = o => new Set(words(o).replace(/<[^>]+>/g, ' ').match(/\d[\d.,:]*\d|\d/g) || [])
const compare = (where, o) => {
  const A = new Set(facts[where]), B = numbers(o)
  const lost = [...A].filter(n => !B.has(n)), added = [...B].filter(n => !A.has(n))
  if (lost.length || added.length) fail(where, lost.length ? 'missing on the page: ' + lost.join(' ') : '', added.length ? 'not in facts.json: ' + added.join(' ') : '')
}
for (const g of pages) {
  for (const e of g.items) compare(`${g.id} ${e.id}`, e)
  if (g.id !== 'mistakes') compare(g.id + ' intro and sold', { a: g.lead, b: g.sold || '', c: g.where || '' })
  // The short times in the fireworks table repeat what the item says.
  for (const e of g.items) for (const n of e.by?.match(/\d\d:\d\d/g) || []) if (!words(e).includes(n)) fail(g.id, e.id, 'table says', n)
}
guide.clock.forEach(([t, text]) => compare('clock ' + t, { a: t + ' ' + text }))

const base = repo + `guides/${slug}/`
const files = [base + 'index.html', ...pages.map(p => base + p.id + '/index.html')]
const html = Object.fromEntries(files.map(f => [f, readFileSync(f, 'utf8')]))
const ids = f => [...html[f].matchAll(/ id="([^"]+)"/g)].map(m => m[1])
for (const f of files) {
  const name = f.slice(base.length), t = html[f]
  if (t.match(/<h1/g)?.length !== 1) fail(name, 'needs exactly one h1')
  if (new Set(ids(f)).size !== ids(f).length) fail(name, 'duplicate id')
  if (/[\u0590-\u05ff]|hreflang|omri\.aviam/.test(t)) fail(name, 'text or link from another edition')
  if (/undefined|\[object/.test(t)) fail(name, 'broken template value')
  const refs = [...t.matchAll(/ (?:href|src|poster|data-src)="([^"]+)"/g)].map(m => m[1]).concat([...t.matchAll(/srcset="([^"]+)"/g)].flatMap(m => m[1].split(', ').map(s => s.split(' ')[0])))
  for (const r of refs) {
    if (/^(https?:|data:)/.test(r)) continue
    const [path, anchor] = r.split('#'), clean = path.split('?')[0]
    const target = !clean ? f : resolve(dirname(f), clean) + (clean.endsWith('/') ? '/index.html' : '')
    if (!existsSync(target)) fail(name, 'dead link', r)
    else if (anchor && !ids(files.find(x => resolve(x) === resolve(target)) || f).includes(anchor)) fail(name, 'dead anchor', r)
  }
}
const used = new Set(files.flatMap(f => [...html[f].matchAll(/img\/([\w-]+)-\d+\.webp/g)].map(m => m[1])))
for (const f of readdirSync(base + 'img')) if (f.endsWith('.webp') && !used.has(f.replace(/-\d+\.webp$/, ''))) fail('unused photo', f)
console.log(bad ? bad + ' problems' : 'All facts, links and photos check out')
process.exitCode = bad ? 1 : 0
