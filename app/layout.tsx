import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Trees Damansara | Luxury 3BR Condominium Rental Selangor',
  description: 'Rent the entire 3-bedroom, 2-bathroom luxury unit at The Trees Damansara, Perdana. Modern facilities including pool, gym, sauna & 24hr security. Completed 2020.',
  keywords: 'The Trees Damansara rental, 3 bedroom condo Damansara Perdana, luxury apartment Selangor, vacation rental Malaysia, entire unit rental',
  openGraph: {
    title: 'The Trees Damansara | Luxury 3BR Condominium Rental Selangor',
    description: 'Modern 3BR/2BA unit with premium facilities in prestigious Damansara Perdana development.',
    images: ['/hero-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-body">
        {children}
      </body>
    </html>
  )
}