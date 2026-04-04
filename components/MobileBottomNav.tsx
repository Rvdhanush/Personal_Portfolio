'use client'

import { useState, useEffect } from 'react'
import { Home, Wrench, Briefcase, FolderOpen, Mail, ArrowUp } from 'lucide-react'

const MobileBottomNav = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [showScrollTop, setShowScrollTop] = useState(false)

  const navItems = [
    { name: 'Home',       id: 'home',       icon: Home },
    { name: 'Skills',     id: 'skills',     icon: Wrench },
    { name: 'Experience', id: 'experience', icon: Briefcase },
    { name: 'Projects',   id: 'projects',   icon: FolderOpen },
    { name: 'Contact',    id: 'contact',    icon: Mail },
  ]

  const allSections = ['home', 'about', 'skills', 'experience', 'projects', 'leadership', 'certifications', 'contact']

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setShowScrollTop(scrollY > 400)

      const scrollPosition = scrollY + 120
      for (let i = allSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(allSections[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(allSections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Floating scroll-to-top — sits above the bottom nav */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed right-4 z-50 md:hidden w-10 h-10 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          showScrollTop ? 'bottom-20 opacity-100 pointer-events-auto' : 'bottom-20 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} />
      </button>

      {/* Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="flex items-center justify-around h-16 px-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={item.name}
                className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full rounded-lg transition-colors ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                <item.icon
                  size={21}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <span className={`text-xs leading-none ${isActive ? 'font-semibold' : 'font-normal'}`}>
                  {item.name}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}

export default MobileBottomNav
