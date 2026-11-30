// Google Analytics 4 helpers. The gtag script itself is loaded in index.html.
declare global { interface Window { gtag?: (...args: unknown[]) => void } }
export const track = (name: string, params: Record<string, unknown> = {}) => {
  try { window.gtag?.('event', name, params) } catch { /* never break the site because of analytics */ }
}
const titles: Record<string, string> = { '/': 'Home', '/about': 'About', '/fleet': 'Fleet', '/trips': 'Trips' }
// The site uses #-routes, which GA ignores, so we report each page view manually.
export const pageView = (path: string) =>
  track('page_view', { page_path: path, page_location: window.location.origin + path, page_title: titles[path] ?? path })
