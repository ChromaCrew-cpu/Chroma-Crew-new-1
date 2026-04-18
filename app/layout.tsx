import type { Metadata, Viewport } from 'next'
import { StoreProvider } from '@/lib/store'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { AnnouncementBar } from '@/components/announcement-bar'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#080808',
}

export const metadata: Metadata = {
  title: 'ChromaCrew — Custom DTF T-Shirts | Sri Lanka',
  description: 'Premium DTF printed custom t-shirts. Cash on Delivery available. Islandwide delivery across Sri Lanka. Based in Colombo.',
  keywords: ['DTF printing', 'custom t-shirts', 'Sri Lanka', 'Colombo', 'cash on delivery', 'custom apparel'],
  openGraph: {
    title: 'ChromaCrew — Custom DTF T-Shirts',
    description: 'Premium custom DTF t-shirts. COD available. Islandwide delivery.',
    type: 'website',
    locale: 'en_LK',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </StoreProvider>
      </body>
    </html>
  )
}
