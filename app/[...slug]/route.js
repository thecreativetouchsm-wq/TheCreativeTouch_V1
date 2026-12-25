import { pages, renderHtml } from '../html'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return Array.from(pages.keys(), name => ({ slug: name.split('/') }))
}

export async function GET(request, { params }) {
  const { slug } = await params
  return renderHtml(slug.join('/'))
}
