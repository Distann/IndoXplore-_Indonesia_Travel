import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
import { CartProvider } from '@/lib/cart-context'
import { LangProvider } from '@/lib/lang-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  display: 'swap',
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'IndoXplore — Premium Bali Tours, Activities & Car Rental',
  description:
    'Discover the magic of Bali & Indonesia with IndoXplore. Award-winning tours, thrilling activities, luxury car rentals, and bespoke itineraries.',
  keywords:
    'Bali tours, Indonesia travel, car rental Bali, Bali activities, Mount Batur, Nusa Penida, Komodo tours, IndoXplore',
}

export const viewport: Viewport = {
  themeColor: '#00c9b1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body
        className="antialiased"
        style={{
          fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif',
          backgroundColor: '#f8fafc',
          color: '#0f172a',
          overflowX: 'hidden',
        }}
      >
        <CartProvider>
          <LangProvider>
            <Navbar />
            <CartDrawer />
            <main>{children}</main>
            <Footer />
          </LangProvider>
        </CartProvider>
      </body>
    </html>
  )
}