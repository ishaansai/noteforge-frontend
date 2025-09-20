import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NoteForge - AI-Powered Study Notes',
  description: 'Transform YouTube videos and PDFs into comprehensive study notes, flashcards, and concept maps with AI assistance.',
  keywords: ['study notes', 'flashcards', 'AI', 'education', 'learning', 'YouTube', 'PDF'],
  authors: [{ name: 'NoteForge Team' }],
  creator: 'NoteForge',
  publisher: 'NoteForge',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://noteforge.app'),
  openGraph: {
    title: 'NoteForge - AI-Powered Study Notes',
    description: 'Transform YouTube videos and PDFs into comprehensive study notes, flashcards, and concept maps.',
    url: 'https://noteforge.app',
    siteName: 'NoteForge',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NoteForge - AI-Powered Study Notes',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NoteForge - AI-Powered Study Notes',
    description: 'Transform YouTube videos and PDFs into comprehensive study notes, flashcards, and concept maps.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}