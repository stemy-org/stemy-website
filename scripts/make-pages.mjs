// Runs after `npm run build`. GitHub Pages has no rewrites, so an address like /members is
// only a proper page (status 200, listed by Google) if a file exists for it. This copies the
// built index.html to one file per route. Routes come from src/App.jsx and src/data.js, so
// new pages and programs are picked up automatically.
import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const app = await readFile('src/App.jsx', 'utf8')
const data = await readFile('src/data.js', 'utf8')

const paths = [...app.matchAll(/<Route path="\/([^"]+)"/g)].map((m) => m[1])
const slugs = [...data.matchAll(/\bslug: '([^']+)'/g)].map((m) => m[1])
const routes = [...new Set(paths.flatMap((p) => p.includes(':slug') ? slugs.map((s) => p.replace(':slug', s)) : [p]))]
if (!routes.length || !slugs.length) throw new Error('No routes found: check the patterns in scripts/make-pages.mjs')

const write = async (file) => {
  await mkdir(dirname(file), { recursive: true })
  await copyFile('dist/index.html', file)
}

for (const route of routes) {
  await write(`dist/${route}.html`)
  // A page with pages below it (/programs) is also a folder, so it needs an index as well.
  if (routes.some((r) => r.startsWith(route + '/'))) await write(`dist/${route}/index.html`)
  console.log('/' + route)
}
// Anything else shows the site's own "not found" page.
await write('dist/404.html')
console.log(`\n${routes.length} pages`)
