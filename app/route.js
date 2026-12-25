import { renderHtml } from './html'

export const dynamic = 'force-static'

export function GET() {
  return renderHtml('index.html')
}
