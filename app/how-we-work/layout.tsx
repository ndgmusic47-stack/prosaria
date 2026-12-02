import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How We Work',
  description: 'How Prosaria buys a collectables business: understand the economics, value the stock properly, agree a transaction that suits the owner, support the handover and then improve how the business trades.',
  alternates: { canonical: '/how-we-work' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
