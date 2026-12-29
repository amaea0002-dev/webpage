import type { MetadataRoute } from 'next'
import { LISTED_ROUTES } from '../lib/site-mode.ts'

export default function sitemap(): MetadataRoute.Sitemap {
  return LISTED_ROUTES.map(path => ({ url: `https://amaea.co.uk${path === '/' ? '' : path}` }))
}
