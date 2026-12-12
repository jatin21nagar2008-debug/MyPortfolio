import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { PROFILE } from '../data/profile'

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 border-t border-[#171717]/10 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-label text-xs tracking-[0.22em] text-[#B99276] uppercase">
              04 / Education
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-4xl">
              Academic{' '}
              <span className="font-serif-editorial italic font-normal text-[#B99276]">
                Foundation
              </span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#77736F]">
              Building computer application fundamentals alongside practical
              frontend web development.
            </p>
          </motion.div>

          {/* Compact vertical editorial timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-8 border-l border-[#171717]/15 pl-7 sm:pl-9">
              {PROFILE.education.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative rounded-2xl border border-[#171717]/10 bg-[#F8F7F4] p-6 transition-colors duration-300 hover:border-[#B99276]/55"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[35px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#B99276] bg-[#F8F7F4] sm:-left-[43px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[#B99276]">
                      <GraduationCap className="h-4 w-4" />
                      <span className="font-mono-label text-[11px] tracking-[0.16em] uppercase">
                        {item.institution}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#171717]/12 bg-[#F1EEE8] px-3 py-0.5 font-mono-label text-[11px] font-medium text-[#171717]">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#171717]">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#77736F]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
