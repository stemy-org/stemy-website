// Copies every photo and PDF the site uses from the old Wix site into src/assets/,
// so the site keeps working after the Wix site is deleted.
// Run by the "Save photos from Wix" GitHub workflow (or locally: node scripts/save-media.mjs).
// Must run while stemy.org still points at Wix, because the PDFs are fetched from there.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'

const MEDIA = 'https://static.wixstatic.com/media/'
const data = await readFile(new URL('../src/data.js', import.meta.url), 'utf8')
const out = (folder) => new URL(`../src/assets/${folder}/`, import.meta.url)
await mkdir(out('media'), { recursive: true })
await mkdir(out('files'), { recursive: true })

const localName = (id) => `${id.split('~')[0]}.${id.split('.').pop().toLowerCase().replace('jpeg', 'jpg')}`
const exists = (url) => access(url).then(() => true, () => false)

const jobs = []
const photos = [...new Set(data.match(/[0-9a-f]{6}_[0-9a-f]{32}~mv2[A-Za-z0-9_]*\.(?:jpe?g|png|webp|gif)/gi) || [])]
for (const id of photos) {
  const name = localName(id)
  jobs.push({ folder: 'media', name, url: `${MEDIA}${id}/v1/fit/w_1600,h_1600,q_85/${name}`, type: 'image/' })
}
jobs.push({
  folder: 'media', name: 'stemy-logo.png', type: 'image/',
  url: `${MEDIA}7eb588_d9b357e17ca64e7baa3ffeb517b4ed64~mv2.png/v1/crop/x_0,y_0,w_2154,h_481/fill/w_928,h_208,al_c,q_90/stemy-logo.png`,
})
const pdfs = [...new Set(data.match(/[0-9a-f]{6}_[0-9a-f]{32}\.pdf/g) || [])]
for (const name of pdfs) jobs.push({ folder: 'files', name, url: `https://www.stemy.org/_files/ugd/${name}`, type: 'application/pdf' })

let saved = 0, skipped = 0
const failed = []
for (const job of jobs) {
  const dest = new URL(job.name, out(job.folder))
  if (await exists(dest)) { skipped++; continue }
  try {
    const res = await fetch(job.url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (site migration)' } })
    const type = res.headers.get('content-type') || ''
    if (!res.ok || !type.startsWith(job.type)) throw new Error(`${res.status} ${type}`)
    await writeFile(dest, Buffer.from(await res.arrayBuffer()))
    saved++
    console.log('saved', job.folder + '/' + job.name)
  } catch (err) {
    failed.push(`${job.name}: ${err.message}`)
  }
}
console.log(`\n${saved} saved, ${skipped} already saved, ${failed.length} failed`)
if (failed.length) { console.log(failed.join('\n')); process.exitCode = 1 }
