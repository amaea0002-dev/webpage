/**
 * Old page addresses that are still linked or listed in search, and where they go while those pages are unpublished.
 * Redirects are temporary, because a page may be published again at its old address.
 */
export const RETIRED_PAGES: Readonly<Record<string, string>> = {
  'annual-reviews': '/features#suitability-reviews',
  'consumer-duty': '/features',
  'vulnerable-clients': '/features#chapter-2',
  'rmar-filing': '/features#chapter-6',
  integrations: '/pricing#availability',
  networks: '/contact',
  'compliance-software-guide': '/features',
  glossary: '/',
  blog: '/',
}

/** Both forms of each address, `/name` and `/name.html`, in one step. */
export function retiredPageRedirects() {
  return Object.entries(RETIRED_PAGES).flatMap(([page, destination]) =>
    [`/${page}`, `/${page}.html`].map(source => ({ source, destination, permanent: false })))
}
