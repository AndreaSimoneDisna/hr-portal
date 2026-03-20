import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { I18nProvider } from '@/modules/i18n/I18nProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portal del Empleado RRHH',
  description: 'Sistema interno de gestión para empleados',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}
