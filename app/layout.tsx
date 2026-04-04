import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import MobileBottomNav from '@/components/MobileBottomNav'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dhanush Rathinavelu - Portfolio',
  description: 'Machine Learning Engineer, Data Science Practitioner, and Generative AI Developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        {/* pb-16 on mobile gives space above the bottom nav bar; removed on md+ */}
        <div className="pb-16 md:pb-0">
          {children}
        </div>
        <MobileBottomNav />
      </body>
    </html>
  )
}
