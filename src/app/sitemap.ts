import type { MetadataRoute } from 'next'
import { LISTED_ROUTES } from '../lib/site-mode.ts'

/** When each page's content last changed. Update the date with the page: search engines ignore dates they find wrong. */
const LAST_CHANGED: Record<(typeof LISTED_ROUTES)[number], string> = {
  '/': '2027-01-02',
  '/about': '2027-01-02',
  '/features': '2027-01-02',
  '/ask-amaea': '2027-01-01',
  '/pricing': '2027-01-02',
  '/contact': '2027-01-01',
  '/register-interest': '2027-01-02',
  '/privacy': '2027-01-02',
  '/cookies': '2026-12-29',
  '/terms': '2027-01-01',
  '/security': '2027-01-02',
  '/sub-processors': '2027-01-01',
  '/open-book-compliance': '2027-01-02',
  '/compare/amaea-vs-advisoryai': '2027-01-02',
  '/compare/amaea-vs-aveni': '2027-01-02',
  '/compare/amaea-vs-model-office': '2027-01-02',
  '/compare/amaea-vs-intelliflo-iq': '2027-01-02',
  '/compare/amaea-vs-fintel': '2027-01-02',
  '/integrations/intelliflo-office': '2027-01-02',
  '/integrations/sharepoint': '2027-01-02',
}

export default function sitemap(): MetadataRoute.Sitemap {
  return LISTED_ROUTES.map(path => ({ url: `https://amaea.co.uk${path === '/' ? '' : path}`, lastModified: LAST_CHANGED[path] }))
}
