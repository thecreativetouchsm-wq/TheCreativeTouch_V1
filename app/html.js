import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

const directory = path.join(process.cwd(), 'templates')
export const pages = new Map(
  readdirSync(directory).filter(file => file.endsWith('.html')).map(file => [file, file])
)
pages.set('admin', 'admin/index.html')
pages.set('admin/index.html', 'admin/index.html')

export function renderHtml(name) {
  const file = pages.get(name)
  if (!file) return new Response('Page not found', { status: 404 })
  return new Response(readFileSync(path.join(directory, file)), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  })
}
