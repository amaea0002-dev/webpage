import { after } from 'next/server'
import { handleEnquiry } from '@/lib/forms/handle-enquiry'

export const dynamic = 'force-dynamic'
// Security check, team email, then the optional welcome email, each with its own timeout.
export const maxDuration = 30

export async function POST(request: Request) {
  return handleEnquiry(request, { defer: task => after(task) })
}
