import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Appointment Setting Dashboard',
  description: 'Appointment Setting',
  icons: {
    icon: [
      {
        url: '/appointmentsetting.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/appointmentsetting.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/appointmentsetting.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/appointmentsetting.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
