import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What We Buy',
  description: 'Prosaria buys trading card shops, statue and figure dealers, model kit retailers, miniatures and wargaming stores, comic and memorabilia businesses and collectables websites across the UK.',
  alternates: { canonical: '/what-we-invest-in' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
