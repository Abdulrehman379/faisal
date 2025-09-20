import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Abdul Rehman website',
  description: 'Har page tafseel aur image ke sath',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        <header className="bg-blue-600 text-white shadow-md">
          <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-xl font-bold">Abdul Rehman's Website</h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl mx-auto p-6">{children}</main>

        <footer className="bg-gray-200 text-center p-4 text-sm">
          © {new Date().getFullYear()} Abdul Rehman Website — Built with Next.js
        </footer>
      </body>
    </html>
  )
}
