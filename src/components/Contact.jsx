import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons'
import { PROFILE } from '../data/profile'
import { normalizeExternalUrl } from '../utils/image'

const CURRENT_YEAR = new Date().getFullYear()

export default function Contact() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const phoneNumber = (PROFILE.contact.phone || '').trim()
  const phoneHref = phoneNumber ? `tel:${phoneNumber.replace(/\s+/g, '')}` : ''
  const emailAddress = PROFILE.contact.email.trim()
  const linkedinUrl = normalizeExternalUrl(PROFILE.contact.linkedin)
  const githubUrl = normalizeExternalUrl(PROFILE.contact.github)

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    if (!senderName.trim() || !message.trim()) return

    if (emailAddress) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${senderName.trim()}`
      )
      const body = encodeURIComponent(
        `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim() || 'Not provided'}\n\n${message.trim()}`
      )
      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
    }

    setSubmitted(true)
    setSenderName('')
    setSenderEmail('')
    setMessage('')
  }

  return (
    <footer
      id="contact"
      className="editorial-grid-dark relative z-10 overflow-hidden bg-[#151515] pt-24 pb-12 text-[#F8F7F4] sm:pt-28"
    >
      {/* Subtle bronze radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,146,118,0.45) 0%, rgba(21,21,21,0) 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Headline & Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono-label text-xs tracking-[0.22em] text-[#B99276] uppercase">
              05 / Contact
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
              Let&apos;s build something{' '}
              <span className="font-serif-editorial italic font-normal text-[#B99276]">
                great together.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#F8F7F4]/65">
              Open to frontend internships, collaborative web projects, and
              creative developer opportunities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setDrawerOpen(true)
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B99276] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#151515] uppercase transition-all duration-300 hover:bg-[#F8F7F4] hover:shadow-[0_14px_30px_rgba(185,146,118,0.28)]"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 text-xs text-[#F8F7F4]/60">
                <MapPin className="h-3.5 w-3.5 text-[#B99276]" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Clean Contact Channels & Easy-to-Update Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 lg:col-span-5"
          >
            {/* Phone */}
            {phoneNumber && (
              <a
                href={phoneHref}
                className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4 transition-colors hover:border-[#B99276]/60"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#F8F7F4]">
                      {phoneNumber}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#B99276]" />
              </a>
            )}

            {/* Email */}
            {emailAddress ? (
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4 transition-colors hover:border-[#B99276]/60"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#F8F7F4]">
                      {emailAddress}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#B99276]" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4">
                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      Email Placeholder
                    </p>
                    <p className="text-sm text-[#F8F7F4]/75">
                      Add your email in{' '}
                      <code className="font-mono-label text-xs text-[#B99276]">
                        src/data/profile.js
                      </code>
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#F8F7F4]/15 px-2.5 py-0.5 font-mono-label text-[10px] text-[#F8F7F4]/50">
                  Placeholder
                </span>
              </div>
            )}

            {/* LinkedIn */}
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4 transition-colors hover:border-[#B99276]/60"
              >
                <div className="flex items-center gap-3.5">
                  <LinkedInIcon className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#F8F7F4]">
                      Connect on LinkedIn
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#B99276]" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4">
                <div className="flex items-center gap-3.5">
                  <LinkedInIcon className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      LinkedIn Placeholder
                    </p>
                    <p className="text-sm text-[#F8F7F4]/75">
                      Add your LinkedIn URL in{' '}
                      <code className="font-mono-label text-xs text-[#B99276]">
                        src/data/profile.js
                      </code>
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#F8F7F4]/15 px-2.5 py-0.5 font-mono-label text-[10px] text-[#F8F7F4]/50">
                  Placeholder
                </span>
              </div>
            )}

            {/* GitHub */}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4 transition-colors hover:border-[#B99276]/60"
              >
                <div className="flex items-center gap-3.5">
                  <GitHubIcon className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-[#F8F7F4]">
                      Explore Repositories
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#B99276]" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-[#F8F7F4]/12 bg-[#F8F7F4]/[0.03] px-5 py-4">
                <div className="flex items-center gap-3.5">
                  <GitHubIcon className="h-4 w-4 text-[#B99276]" />
                  <div>
                    <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F8F7F4]/50 uppercase">
                      GitHub Placeholder
                    </p>
                    <p className="text-sm text-[#F8F7F4]/75">
                      Add your GitHub URL in{' '}
                      <code className="font-mono-label text-xs text-[#B99276]">
                        src/data/profile.js
                      </code>
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#F8F7F4]/15 px-2.5 py-0.5 font-mono-label text-[10px] text-[#F8F7F4]/50">
                  Placeholder
                </span>
              </div>
            )}
          </motion.div>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F8F7F4]/10 pt-8 text-xs text-[#F8F7F4]/50 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-serif-editorial text-lg italic text-[#F8F7F4]">
              {PROFILE.initials}
            </span>
            <span>
              &copy; {CURRENT_YEAR} {PROFILE.name}. All rights
              reserved.
            </span>
          </div>

          <a
            href="#top"
            className="font-mono-label text-[11px] tracking-[0.18em] text-[#F8F7F4]/60 uppercase transition-colors hover:text-[#B99276]"
          >
            Back to Top &uarr;
          </a>
        </div>
      </div>

      {/* Contact Inquiry Modal */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#151515]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] p-6 text-[#171717] shadow-[0_32px_80px_rgba(0,0,0,0.4)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-label text-[10px] tracking-[0.2em] text-[#B99276] uppercase">
                    Get In Touch
                  </p>
                  <h3
                    id="contact-modal-title"
                    className="mt-1 text-2xl font-semibold tracking-tight"
                  >
                    Connect with {PROFILE.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close contact dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 text-[#77736F] hover:border-[#171717] hover:text-[#171717]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#B99276]/30 bg-[#B99276]/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-[#B99276]" />
                  <p className="mt-3 text-base font-semibold text-[#171717]">
                    Message Prepared
                  </p>
                  <p className="mt-1.5 text-sm text-[#77736F]">
                    {emailAddress
                      ? 'Your email client has been opened to send your message.'
                      : 'Email delivery activates automatically once you add your email address in src/data/profile.js.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-5 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-semibold text-[#F8F7F4]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B99276]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wider uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B99276]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wider uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project or opportunity..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B99276]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
