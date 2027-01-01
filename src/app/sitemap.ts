import type { MetadataRoute } from 'next'
import { LISTED_ROUTES } from '../lib/site-mode.ts'

/** When each page's content last changed. Update the date with the page: search engines ignore dates they find wrong. */
const LAST_CHANGED: Record<(typeof LISTED_ROUTES)[number], string> = {
  '/': '2027-01-01',
  '/about': '2027-01-01',
  '/features': '2027-01-01',
  '/ask-amaea': '2027-01-01',
  '/pricing': '2027-01-01',
  '/contact': '2027-01-01',
  '/register-interest': '2027-01-01',
  '/privacy': '2027-01-01',
  '/cookies': '2026-12-29',
  '/terms': '2027-01-01',
  '/security': '2027-01-01',
  '/sub-processors': '2027-01-01',
}

export default function sitemap(): MetadataRoute.Sitemap {
  return LISTED_ROUTES.map(path => ({ url: `https://amaea.co.uk${path === '/' ? '' : path}`, lastModified: LAST_CHANGED[path] }))
}
