import React from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/profile'

export default function About() {
  return (
    <section
      id="about"
      className="editorial-grid-dark relative z-10 overflow-hidden bg-[#151515] py-24 text-[#F8F7F4] sm:py-28"
    >
      {/* Subtle bronze ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,146,118,0.4) 0%, rgba(21,21,21,0) 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial index & heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-label text-xs tracking-[0.22em] text-[#B99276] uppercase">
              01 / About Me
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem]">
              Design-minded{' '}
              <span className="font-serif-editorial italic font-normal text-[#B99276]">
                frontend learner
              </span>{' '}
              focused on clarity &amp; craft.
            </h2>
          </motion.div>

          {/* Right editorial narrative & structured academic facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-[#F8F7F4]/90 sm:text-xl">
              {PROFILE.aboutSummary}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#F8F7F4]/65">
              Having completed my Class 12th in Commerce with 79.6%, I am now
              building my foundation in computer applications and modern
              frontend engineering — turning visual ideas into responsive,
              accessible web experiences.
            </p>

            {/* Editorial hairline key facts row */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F8F7F4]/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono-label text-[11px] tracking-[0.18em] text-[#B99276] uppercase">
                  Current Study
                </p>
                <p className="mt-2 text-base font-medium text-[#F8F7F4]">
                  BCA – First Year
                </p>
                <p className="mt-1 text-sm text-[#F8F7F4]/60">
                  LBS College, Harda
                </p>
              </div>

              <div>
                <p className="font-mono-label text-[11px] tracking-[0.18em] text-[#B99276] uppercase">
                  12th Commerce
                </p>
                <p className="mt-2 text-base font-medium text-[#F8F7F4]">
                  79.6% Score
                </p>
                <p className="mt-1 text-sm text-[#F8F7F4]/60">
                  Commerce Stream
                </p>
              </div>

              <div>
                <p className="font-mono-label text-[11px] tracking-[0.18em] text-[#B99276] uppercase">
                  Based In
                </p>
                <p className="mt-2 text-base font-medium text-[#F8F7F4]">
                  Harda, M.P.
                </p>
                <p className="mt-1 text-sm text-[#F8F7F4]/60">India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
