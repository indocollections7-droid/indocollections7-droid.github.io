// Analytics helpers: Google Analytics 4 + Meta Pixel. Both scripts are loaded in index.html.
declare global { interface Window { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void } }

// Meta Pixel event sent when someone clicks a WhatsApp button. Use 'Lead' to optimise ads for leads, or 'Contact'.
const META_WHATSAPP_EVENT = 'Lead'

const fb = (...args: unknown[]) => { try { window.fbq?.(...args) } catch { /* never break the site because of analytics */ } }

export const track = (name: string, params: Record<string, unknown> = {}) => {
  try { window.gtag?.('event', name, params) } catch { /* ignore */ }
  // Map our events to Meta Pixel events
  if (name === 'page_view') fb('track', 'PageView')
  else if (name === 'whatsapp_click') fb('track', META_WHATSAPP_EVENT, { content_name: String(params.location ?? '') })
  else if (name === 'download_ship_pdf') fb('track', 'ViewContent', { content_name: params.ship, content_category: 'ship' })
  else if (name === 'download_trip_pdf') fb('track', 'ViewContent', { content_name: `${params.ship} - ${params.route}`, content_category: 'trip' })
  else if (name === 'video_play') fb('trackCustom', 'VideoPlay', { guest: params.guest })
}

const titles: Record<string, string> = { '/': 'Home', '/about': 'About', '/fleet': 'Fleet', '/trips': 'Trips' }
// The site uses #-routes, which analytics tools ignore, so each page view is reported manually.
export const pageView = (path: string) =>
  track('page_view', { page_path: path, page_location: window.location.origin + path, page_title: titles[path] ?? path })
