// Public routes in the updated website. Unreviewed legacy marketing pages remain gated.

/** Published pages that search engines may list. */
export const LISTED_ROUTES = ['/', '/about', '/features', '/ask-amaea', '/pricing', '/contact', '/register-interest', '/privacy', '/cookies', '/terms', '/security', '/sub-processors', '/open-book-compliance', '/compare/amaea-vs-advisoryai', '/compare/amaea-vs-aveni', '/compare/amaea-vs-model-office', '/compare/amaea-vs-intelliflo-iq', '/compare/amaea-vs-fintel', '/integrations/intelliflo-office', '/integrations/sharepoint'] as const

/** Published for people who are sent the link: noindex, and not in the sitemap, header or footer. */
export const UNLISTED_ROUTES = ['/invite-only', '/unsubscribe'] as const

export const RELEASE_ROUTES = [...LISTED_ROUTES, ...UNLISTED_ROUTES] as const

export function isFullSite(mode = process.env.NEXT_PUBLIC_SITE_MODE): boolean {
  return mode === 'full'
}

/** Is this path public in the current mode? Paths are compared without a trailing slash. */
export function isPublishedRoute(pathname: string, mode = process.env.NEXT_PUBLIC_SITE_MODE): boolean {
  if (isFullSite(mode)) return true
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  return (RELEASE_ROUTES as readonly string[]).includes(path)
}
