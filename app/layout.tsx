import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import StructuredData, { organisationSchema, websiteSchema } from '@/components/StructuredData'

const DESC = 'Prosaria owns and acquires businesses in the UK hobby and collectables industry: trading card shops, statue and figure dealers, model kit retailers, miniatures stores and collectables websites. Owner of Sultan of Statues.'

export const metadata: Metadata = {
  title: {
    default: 'Prosaria | We Buy UK Hobby and Collectables Businesses',
    template: '%s | Prosaria',
  },
  description: DESC,
  metadataBase: new URL('https://www.prosaria.co.uk'),
  openGraph: {
    type:'website', locale:'en_GB', url:'https://www.prosaria.co.uk', siteName:'Prosaria',
    title:'Prosaria | We Buy UK Hobby and Collectables Businesses', description: DESC,
  },
  alternates: { canonical: '/' },
  robots: { index:true, follow:true, googleBot: { index:true, follow:true, 'max-snippet':-1, 'max-image-preview':'large' } },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/barlow-condensed-latin-800-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <StructuredData data={[organisationSchema, websiteSchema]} />
      </head>
      <body className="antialiased" style={{overflowX:"hidden",maxWidth:"100vw"}}>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
