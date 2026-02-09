import Link from 'next/link'
import './globals.css'

export const metadata = {
  title: 'Blue River Task',
  description: 'Simple multi-page site using Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body className='min-h-screen flex flex-col'>
        {/* Header */}
        <header className='bg-gray-900 text-white p-4'>
          <nav className='max-w-5xl mx-auto flex gap-6'>
            <Link href='/' className='hover:underline'>
              Home
            </Link>
            <Link href='/about' className='hover:underline'>
              About
            </Link>
            <Link href='/contact' className='hover:underline'>
              Contact
            </Link>
          </nav>
        </header>

        {/* Page content */}
        <main className='flex-1 max-w-5xl mx-auto p-6'>{children}</main>

        {/* Footer */}
        <footer className='bg-gray-100 text-center p-4 text-sm'>
          © 2026 Blue River Task
        </footer>
      </body>
    </html>
  )
}
