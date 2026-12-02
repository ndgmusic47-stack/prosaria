import type { Metadata } from 'next'
import StructuredData, { faqSchema } from '@/components/StructuredData'
import { sellerFaq } from '@/lib/sellerFaq'

const URL = 'https://www.prosaria.co.uk/sell-your-business'

export const metadata: Metadata = {
  title: 'Sell Your Collectables Business',
  description:
    'Sell your trading card shop, statue or figure business, model kit retailer, miniatures store or collectables website in the UK. Prosaria buys hobby and collectables businesses directly and runs them. Confidential, no broker, no obligation.',
  alternates: { canonical: '/sell-your-business' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: URL,
    siteName: 'Prosaria',
    title: 'Sell Your Collectables Business | Prosaria',
    description:
      'Prosaria buys hobby and collectables businesses in the UK and runs them. Trading cards, statues, model kits, miniatures, comics and memorabilia.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData data={faqSchema(sellerFaq, URL)} />
      {children}
    </>
  )
}
