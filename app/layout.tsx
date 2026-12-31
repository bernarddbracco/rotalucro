import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RotaLucro | Descubra o lucro real de cada corrida',
  description: 'Calcule o lucro real das suas corridas considerando combustível, manutenção, seguro, depreciação e tempo trabalhado.',
  applicationName: 'RotaLucro',
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: '/app-icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  appleWebApp: { capable: true, title: 'RotaLucro', statusBarStyle: 'black-translucent' },
}

export const viewport: Viewport = {
  themeColor: '#0b1728',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
