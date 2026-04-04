import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import MobileBottomNav from '@/components/MobileBottomNav'
import ScrollProgressBar from '@/components/ScrollProgressBar'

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
      <head>
        {/* Set dark/light class before paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(s!=='light'&&d)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className={inter.className}>
        <ScrollProgressBar />
        <Navigation />
        {/* pb-16 on mobile gives space above the bottom nav bar */}
        <div className="pb-16 md:pb-0">
          {children}
        </div>
        <MobileBottomNav />
      </body>
    </html>
  )
}
