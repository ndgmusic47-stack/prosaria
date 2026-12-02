import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description: 'Prosaria is a founder-led company buying and building businesses in the UK hobby and collectables industry. Founded by Nathan Powell, owner of Sultan of Statues.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
