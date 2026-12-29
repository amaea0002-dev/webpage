import InviteOnly from '@/components/reference/InviteOnly'
import ReferenceInteractions from '@/components/reference/ReferenceInteractions'
import { bookingUrl, calendlyEmbedUrl } from '@/lib/booking'
import { pageMetadata } from '@/lib/metadata'

// Shared by hand: published, but kept out of search, the sitemap, header and footer.
export const metadata = {
  ...pageMetadata('An invitation from Hasna · Amaea', 'Share a few details about your firm and book a direct chat with Hasna.', '/invite-only'),
  robots: { index: false, follow: false },
}

export default function InviteOnlyPage() {
  const url = bookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL)
  return (
    <>
      <InviteOnly bookingUrl={url} embeds={calendlyEmbedUrl(url) !== null} />
      <ReferenceInteractions />
    </>
  )
}
