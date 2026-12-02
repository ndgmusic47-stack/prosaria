import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact',
  description: 'Speak to Prosaria about selling a hobby or collectables business in the UK, supplying this market, or a capital partnership. Every enquiry is read personally by the founder.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
