import './globals.css'
import Providers from './providers'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'

export const metadata = {
  title: 'Battlecard GameFi',
  description: 'PvP battlecards + SOL micro-stakes, server-validated turns',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <StatusBar />
          <main className="max-w-6xl mx-auto px-4 py-6">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
