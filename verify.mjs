import next from 'next'
import { createServer } from 'node:http'
import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const app = next({ dev: false })
await app.prepare()
const server = createServer(app.getRequestHandler())
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const base = 'http://127.0.0.1:' + server.address().port
async function check(url, file) {
  const response = await fetch(base + url, { redirect: 'manual' })
  assert.equal(response.status, 200, url)
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), readFileSync(file), url)
}
try {
  for (const file of readdirSync('templates').filter(f => f.endsWith('.html'))) {
    await check('/' + file, 'templates/' + file)
  }
  await check('/', 'templates/index.html')
  for (const url of ['/admin/', '/admin', '/admin/index.html']) {
    await check(url, 'templates/admin/index.html')
  }
  for (const file of readdirSync('public')) await check('/' + file, 'public/' + file)
  assert.equal((await fetch(base + '/missing-page.html')).status, 404)
  console.log('All HTML and public assets match byte for byte. Missing URL returns 404.')
} finally {
  server.close()
  await app.close()
}
