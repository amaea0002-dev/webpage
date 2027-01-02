import { handleUnsubscribe } from '@/lib/forms/handle-unsubscribe'

export const dynamic = 'force-dynamic'
// The sheet, the team email, then the confirmation, each with its own timeout.
export const maxDuration = 30

export async function POST(request: Request) {
  return handleUnsubscribe(request)
}
