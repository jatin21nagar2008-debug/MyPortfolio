import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#B99276]/30 bg-[#151515]/96 py-3.5 backdrop-blur-xl shadow-[0_12px_32px_rgba(21,21,21,0.22)]'
          : 'border-b border-[#B99276]/20 bg-[#1C1B19]/92 py-4 backdrop-blur-md shadow-[0_6px_24px_rgba(21,21,21,0.12)]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand signature */}
        <a
          href="#top"
          className="group flex items-baseline gap-2.5 text-[#F8F7F4] focus:outline-none"
        >
          <span className="font-serif-editorial text-2xl italic font-semibold tracking-tight text-[#B99276] transition-colors group-hover:text-[#F8F7F4]">
            {PROFILE.initials}
          </span>
          <span className="h-3 w-px bg-[#F8F7F4]/20" aria-hidden="true" />
          <span className="font-mono-label text-xs font-medium tracking-[0.22em] text-[#F8F7F4]/90 uppercase">
            {PROFILE.name}
          </span>
        </a>

        {/* Center: Desktop links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-[#F8F7F4]/72 transition-colors duration-300 hover:text-[#F8F7F4]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#B99276] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right: Let's Talk CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[#B99276] bg-[#B99276] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#151515] uppercase transition-all duration-300 hover:border-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#151515] md:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F7F4]/20 bg-[#F8F7F4]/8 text-[#F8F7F4] transition-colors hover:border-[#B99276] hover:text-[#B99276] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#B99276]/25 bg-[#151515]/98 px-5 pt-4 pb-6 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-[#F8F7F4] transition-colors hover:bg-[#F8F7F4]/8"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-label text-xs text-[#B99276]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#B99276] px-5 py-3 text-xs font-semibold tracking-wider text-[#151515] uppercase transition-colors hover:bg-[#F8F7F4]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
