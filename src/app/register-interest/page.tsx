import ReferenceInteractions from '@/components/reference/ReferenceInteractions'
import RegisterInterest from '@/components/reference/RegisterInterest'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('Register your interest | Amaea compliance software for IFAs', 'Tell us a little about your firm and we’ll see how Amaea can best help you with your compliance.', '/register-interest')

export default function RegisterInterestPage() {
  return (
    <>
      <RegisterInterest />
      <ReferenceInteractions />
    </>
  )
}
