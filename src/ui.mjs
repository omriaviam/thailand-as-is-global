// Shared parts of every page: head, header, footer, photos, buttons. A new guide reuses these and brings its own content and layouts.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const INSTAGRAM = 'https://www.instagram.com/aviamomri/'
const paths = {
  map: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M19 5L5 19',
}
export const icon = k => `<svg class="ico ico-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
export const wordmark = `<span class="wordmark" translate="no">Thailand <i>as is</i></span>`

/** ctx: { root: path from the page to the guide folder, file: '' or 'index.html', photos, urls, used: Set } */
export function helpers(ctx) {
  const { root, file, photos, urls, used } = ctx
  const href = (id = '', hash = '') => `${root}${id ? id + '/' : ''}${file}${hash ? '#' + hash : ''}` || './'
  const get = key => {
    if (!photos[key]) throw Error('No photo called ' + key)
    used.add(key)
    return photos[key]
  }
  const src = (key, n) => `${root}img/${key}-${n}.webp`
  const srcset = key => photos[key].w.map(n => `${src(key, n)} ${n}w`).join(', ')
  // sizes: how wide the photo is drawn. first: part of the opening screen, so it is not lazy.
  // tall: another crop for phones. name: shared with the photo of the same category on other pages, so it carries over.
  const photo = (key, sizes, { first = false, alt, tall, name } = {}) => {
    const p = get(key), big = p.w.at(-1)
    const img = `<img src="${src(key, big)}" srcset="${srcset(key)}" sizes="${sizes}" width="${big}" height="${p.h}" alt="${esc(alt ?? p.alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${name ? ` style="view-transition-name:cover-${name}"` : ''}>`
    if (!tall) return img
    const t = get(tall)
    return `<picture><source media="(max-width:640px)" srcset="${srcset(tall)}" sizes="100vw" width="${t.w.at(-1)}" height="${t.h}">${img}</picture>`
  }
  const out = (key, label, cls, name) => {
    if (!urls[key]) throw Error('No link called ' + key)
    return `<a class="${cls}" href="${esc(urls[key])}" target="_blank" rel="noopener noreferrer"${name ? ` aria-label="${esc(label)}: ${esc(name)}"` : ''}>${label}</a>`
  }
  const inside = (id, hash, label, cls = 'link') => `<a class="${cls}" href="${href(id, hash)}">${label}</a>`
  const actions = e => {
    const k = e.link || e.id
    return `<p class="actions">${e.book ? out('b' + k, e.book, 'button', e.name) : ''}${e.more ? out(e.more[0], e.more[1], 'link', e.name) : ''}${out('m' + k, icon('map') + (e.map || 'Map'), 'link pin').replace('<a ', `<a aria-label="${esc(e.map || 'Map')}: ${esc(e.name)}" `)}${e.related ? inside(...e.related) : ''}${e.help ? inside('mistakes', ...e.help) : ''}</p>`
  }
  const thai = e => e.th ? `<p class="thai"><span class="sr">In Thai: </span><span lang="th">${e.th}</span></p>` : ''
  return { href, photo, out, inside, actions, thai }
}

export const author = (g, shared) => `<aside class="author"><img src="${shared}omri.jpg" width="96" height="96" alt="Omri" loading="lazy">
  <div><p class="hello">${g.omri.hello}</p><p>${g.omri.short} <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">Follow along on Instagram</a></p></div></aside>`

export const credits = ctx => {
  const seen = new Set()
  const rows = [...ctx.used].map(k => ctx.photos[k]).filter(p => p.by && !seen.has(p.src) && seen.add(p.src))
    .map(p => `<li><a href="${esc(p.src)}" target="_blank" rel="noopener noreferrer">${esc(p.alt)}</a>, ${esc(p.by)}, <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${p.license}</a></li>`).join('')
  return rows && `<details class="credits"><summary>Photo credits</summary><p>Photos not listed here are Thailand As Is footage. The others have been cropped and compressed, and the ShareAlike ones are shared under the same licence.</p><ul>${rows}</ul></details>`
}

/** One suggestion with a reason, then every other page of the guide. */
export const onward = (page, ui) => {
  const [id, title, text, button] = page.next
  return `<nav class="next" aria-labelledby="next"><a class="next-main" href="${ui.href(id)}"><figure>${ui.photo('cover-' + id, '(max-width:900px) 100vw, 60vw', { alt: '', name: id })}</figure><div><h2 id="next">${title}</h2><p>${text}</p><span class="button">${button}</span></div></a></nav>`
}

/** One full HTML document. nav: the pages of the guide, page.id is '' on the guide home. */
export function shell({ guide, page, nav, body, ctx, css, js, site }) {
  const { href, photo } = helpers(ctx)
  const url = `${site}guides/${guide.slug}/${page.id ? page.id + '/' : ''}`
  const current = n => n.id === page.id ? ' aria-current="page"' : ''
  const item = n => `<a href="${href(n.id)}"${current(n)}>${n.label}</a>`
  const og = `${site}guides/${guide.slug}/img/${page.share}`
  const shared = ctx.root + '../../assets/'
  const sheet = nav.map(n => `<li><a href="${href(n.id)}"${current(n)}>${photo('cover-' + n.id, '72px', { alt: '' })}<span><b>${n.label}</b>${n.caption}</span></a></li>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)} | Thailand As Is</title>
<meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="${page.bar || (page.over ? '#0b2126' : '#ffffff')}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Thailand As Is">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${shared}icon.svg" type="image/svg+xml">
<link rel="preload" href="${shared}fonts/chonburi-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${shared}fonts/prompt-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${shared}system.css?v=${css}">
<script defer src="${shared}site.js?v=${js}"></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: page.h1, description: page.description, inLanguage: 'en', dateModified: guide.updated, image: og, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Omri Aviam', url: INSTAGRAM } }).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="${page.id || 'home'}"${page.over ? ' data-over' : ''}>
<a class="skip" href="#main">Skip to the guide</a>
<header class="site"><div class="wrap">
<a class="logo" href="${href()}" aria-label="Thailand As Is, guide home">${wordmark}</a>
<nav aria-label="Guide">${nav.map(item).join('')}</nav>
<details class="menu"><summary aria-label="Menu">${icon('menu')}${icon('close')}</summary><nav aria-label="All pages"><ul>${sheet}</ul></nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer class="site-foot"><div class="wrap">
<div><a class="logo" href="${href()}" aria-label="Thailand As Is, guide home">${wordmark}</a><p>Photos, clips and updates from the road are on Instagram, <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">@aviamomri</a>.</p></div>
<nav aria-label="${guide.name}"><ul>${nav.map(n => `<li>${item(n)}</li>`).join('')}</ul></nav>
${credits(ctx)}
<p class="legal"><span>Updated ${guide.updatedText}</span><span>© 2026 Thailand As Is</span></p>
</div></footer>
</body>
</html>
`
}
