import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TecnoKids — Aprende computación de verdad',
  description: 'Plataforma de computación para niños de 6 a 12 años',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
