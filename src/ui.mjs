// Shared parts of every English page: head, header, footer, photos, buttons. A new guide reuses these and brings its own content and layouts.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
export const INSTAGRAM = 'https://www.instagram.com/omriaviam/'
const HANDLE = '@omriaviam'
const paths = {
  map: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  instagram: 'M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17.2 6.8v.01',
  home: 'M4 11.5 12 4.5l8 7M6.5 9.8V19.5h11V9.8M10.2 19.5v-5h3.6v5',
}
export const icon = k => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
export const wordmark = `<span class="wordmark">Thailand <i>As Is</i></span>`

/** ctx: { root: path from the page to the guide folder, file: '' or 'index.html', photos, urls, used: Set, page } */
export function helpers(ctx) {
  const { root, file, photos, urls, used } = ctx
  const href = (id = '', hash = '') => `${root}${id ? id + '/' : ''}${file}${hash ? '#' + hash : ''}` || './'
  // sizes: how wide the photo is drawn. first: part of the opening screen, so it is not lazy.
  const photo = (key, sizes, { first = false, alt } = {}) => {
    const p = photos[key]
    if (!p) throw Error('No photo called ' + key)
    used.add(key)
    const src = n => `${root}img/${key}-${n}.${p.ext||"webp"}`
    return `<img src="${src(p.w.at(-1))}" srcset="${p.w.map(n => `${src(n)} ${n}w`).join(', ')}" sizes="${sizes}" width="${p.w.at(-1)}" height="${p.h}" alt="${esc(alt ?? p.alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
  }
  const out = (key, label, cls, name) => {
    if (!urls[key]) throw Error('No link called ' + key)
    return `<a class="${cls}" href="${esc(urls[key])}" target="_blank" rel="noopener noreferrer"${name ? ` aria-label="${esc(label)}: ${esc(name)}"` : ''}>${label}</a>`
  }
  const inside = (id, hash, label, cls = 'link') => `<a class="${cls}" href="${href(id, hash)}">${label}</a>`
  const actions = e => {
    const k = e.link || e.id
    return `<p class="actions">${e.book ? out('b' + k, e.book, 'button', e.name) : ''}${(e.more || []).map((m, i, all) => i % 2 ? '' : out(m, all[i + 1], 'link', e.name)).join('')}${out('m' + k, icon('map') + (e.map || 'Map'), 'link pin').replace('<a ', `<a aria-label="${esc(e.name)} on Google Maps" `)}${e.related ? inside(...e.related) : ''}${e.help ? inside('mistakes', ...e.help) : ''}</p>`
  }
  const thai = e => e.th ? `<p class="thai"><span class="sr">In Thai: </span><span lang="th">${e.th}</span></p>` : ''
  return { href, photo, out, inside, actions, thai }
}

export const instagram = (label = HANDLE, cls = 'insta') => `<a class="${cls}" href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer" aria-label="Instagram, ${HANDLE}">${icon('instagram')}<span>${label}</span></a>`

export const author = (g, shared) => `<aside class="author"><img src="${shared}omri.jpg" width="320" height="320" alt="Omri" loading="lazy"><div><p class="hello">${g.omri.hello}</p><p>${g.omri.short}</p><p>${instagram()}</p></div></aside>`

export const credits = ctx => {
  const list = [...ctx.used].filter(k => ctx.photos[k].by)
  const seen = new Set()
  const rows = list.filter(k => !seen.has(ctx.photos[k].src) && seen.add(ctx.photos[k].src)).map(k => {
    const p = ctx.photos[k]
    return `<li><a href="${esc(p.src)}" target="_blank" rel="noopener noreferrer">${esc(p.alt)}</a>, ${esc(p.by)}${p.license ? `, <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${p.license}</a>` : ''}</li>`
  }).join('')
  return rows && `<details class="credits"><summary>Photo credits</summary><p>Photos not listed here are Thailand As Is footage. Some photos have been cropped or compressed. ShareAlike images retain their original licence.</p><ul>${rows}</ul></details>`
}

/** One full HTML document. nav: [{id,label}], page.id is '' on the guide home. */
export function shell({ guide, page, nav, body, ctx, css, js, site }) {
  const { href } = helpers(ctx)
  const url = `${site}guides/${guide.slug}/${page.id ? page.id + '/' : ''}`
  const item = n => `<a href="${href(n.id)}"${n.id === page.id ? ' aria-current="page"' : ''}>${n.label}</a>`
  const home = `<a class="home" href="${href()}"${page.id ? '' : ' aria-current="page"'}>${icon('home')}<span>Home</span></a>`
  const og = `${site}guides/${guide.slug}/img/${page.share}`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)} | Thailand As Is</title>
<meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="#fcfaf5">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23102932'/%3E%3Cg stroke='%23ffc44d' stroke-width='2.6' stroke-linecap='round'%3E%3Cpath d='M16 5v6M16 21v6M5 16h6M21 16h6M8.2 8.2l4.3 4.3M19.5 19.5l4.3 4.3M8.2 23.8l4.3-4.3M19.5 12.5l4.3-4.3'/%3E%3C/g%3E%3C/svg%3E">
${ctx.file ? '' : `<link rel="preload" href="${ctx.root}../../assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>`}
<link rel="stylesheet" href="${ctx.root}../../assets/system.css?v=${css}">
<script defer src="${ctx.root}../../assets/site.js?v=${js}"></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: page.h1 || guide.h1, description: page.description, inLanguage: 'en', dateModified: guide.updated, image: og, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Omri Aviam', url: INSTAGRAM } }).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="${page.id || 'home'}">
<a class="skip" href="#main">Skip to the guide</a>
<header class="site"><div class="bar wrap">
<a class="logo" href="${href()}" aria-label="Thailand As Is, guide home">${wordmark}</a>
<nav aria-label="Guide" class="wide">${home}${nav.map(item).join('')}</nav>
${home}<details class="chapters"><summary>Menu<span class="sr">, all chapters</span></summary>
<nav aria-label="Guide chapters">${nav.map(item).join('')}</nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer class="site-foot night"><div class="foot wrap">
<div class="sign-off"><p>More of Thailand from the road, on Instagram</p>${instagram(HANDLE, 'big-handle')}</div>
<nav aria-label="All pages"><h2>${guide.name}</h2><ul><li>${home}</li>${nav.map(n => `<li>${item(n)}</li>`).join('')}</ul></nav>
<div class="legal"><a class="logo" href="${href()}" aria-label="Thailand As Is, guide home">${wordmark}</a><p>Updated ${guide.updatedText}. © 2026 Thailand As Is</p></div>
${credits(ctx)}
${page.id === 'early' ? `<details class="credits"><summary>Further photo references</summary><p>Background material from the earlier guide. These pictures do not confirm the exact boat, seat or performance.</p><ul>${['express','parade','kalayanamit','yodpiman','yodpiman-river','rama3','boatnight'].map(k => {const p=ctx.photos[k];return `<li><a href="${esc(p.src)}">${esc(p.alt)}</a> · ${esc(p.by)}${p.license?` · <a href="${p.url}">${p.license}</a>`:''}</li>`}).join('')}</ul></details>` : ''}
</div></footer>
</body>
</html>
`
}
