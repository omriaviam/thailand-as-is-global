// Self-check after a build: node src/check.mjs
// 1. Every number in the Hebrew guide (price, time, age, floor, quota, exit) appears in the same English item, and the other way round.
// 2. Every internal link, anchor and image exists, ids are unique, every page has one h1.
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { hebrew, repo } from './build.mjs'
import { guide, pages } from './bangkok-nye-2027/content.mjs'

const slug = 'bangkok-nye-2027', he = hebrew(slug)
let bad = 0
const fail = (...m) => { bad++; console.log('✗', ...m) }

// Numbers written as words on one side only, or moved to a neighbouring field. Reviewed by hand.
const same = {
  'fireworks 3': ['+7'], 'fireworks 102': ['+20:00'], 'fireworks 1': ['+2', '+7'], 'early intro and sold': ['+20:00'],
}
const words = o => Object.entries(o).filter(([k]) => !['id', 'photo', 'link', 'linkId', 'related', 'help', 'more', 'start', 'short', 'links', 'icon', 'action', 'book', 'th'].includes(k)).map(([, v]) => [v].flat(3).join(' ')).join(' ')
const numbers = s => new Set((s.replace(/<[^>]+>/g, ' ').match(/\d[\d.,:]*\d|\d/g) || []))
const compare = (where, a, b) => {
  const ok = same[where] || [], A = numbers(words(a)), B = numbers(words(b))
  const lost = [...A].filter(n => !B.has(n) && !ok.includes('-' + n)), added = [...B].filter(n => !A.has(n) && !ok.includes('+' + n))
  if (lost.length || added.length) fail(where, lost.length ? 'missing in English: ' + lost.join(' ') : '', added.length ? 'only in English: ' + added.join(' ') : '')
}
for (const g of he.nye) {
  const en = pages.find(p => p.id === g.id)
  if (en.items.length !== g.items.length) fail(g.id, 'item count')
  for (const e of g.items) compare(`${g.id} ${e.id}`, e, en.items.find(x => x.id === e.id) || {})
  compare(g.id + ' intro and sold', { a: g.intro, b: g.sold || '' }, { a: en.lead, b: en.sold || '', c: en.where || '', d: (en.sooner || []).slice(0, 2) })
}
he.nyeClock.forEach((c, i) => compare('clock ' + c[0], { a: c[0] + ' ' + c[1] }, { a: guide.clock[i][0] + ' ' + guide.clock[i][1] }))
for (const m of he.nyeMistakes) compare('mistakes ' + m.id, m, pages.at(-1).items.find(x => x.id === m.id) || {})

const base = repo + `guides/${slug}/`
const files = [base + 'index.html', ...pages.map(p => base + p.id + '/index.html')]
const html = Object.fromEntries(files.map(f => [f, readFileSync(f, 'utf8')]))
const ids = f => [...html[f].matchAll(/ id="([^"]+)"/g)].map(m => m[1])
for (const f of files) {
  const name = f.slice(base.length), t = html[f]
  if (t.match(/<h1/g)?.length !== 1) fail(name, 'needs exactly one h1')
  if (new Set(ids(f)).size !== ids(f).length) fail(name, 'duplicate id')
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
