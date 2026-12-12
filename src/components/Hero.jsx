import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import portraitImg from '../assets/jatin-portrait.jpg'
import { PROFILE } from '../data/profile'

export default function Hero() {
  const sectionRef = useRef(null)
  const decorRingRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 50])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (decorRingRef.current) {
        gsap.to(decorRingRef.current, {
          y: -12,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="editorial-grid-bg relative z-10 flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-26 sm:pb-24"
    >
      {/* Minimal architectural diagonal ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[12%] h-72 w-72 rounded-full bg-[#B99276]/12 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Column: Editorial Intro, Heading & CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#171717]/12 bg-[#F8F7F4]/80 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#B99276]" />
            <span className="font-mono-label text-[11px] font-medium tracking-[0.18em] text-[#77736F] uppercase">
              {PROFILE.roleLabel}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#171717] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]"
          >
            Building{' '}
            <span className="font-serif-editorial italic font-semibold text-[#B99276]">
              Digital Experiences
            </span>{' '}
            That Make an{' '}
            <span className="relative inline-block">
              <span className="text-[#B99276]">Impact.</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-[#B99276]/55"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#77736F] sm:text-lg"
          >
            Hi, I&apos;m{' '}
            <span className="font-semibold text-[#171717]">{PROFILE.name}</span> — a{' '}
            <span className="text-[#171717]">BCA First Year student</span> at LBS
            College, Harda, and an aspiring frontend developer crafting clean,
            interactive web interfaces with HTML, CSS, JavaScript, and React.
          </motion.p>

          {/* Two Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-medium text-[#F8F7F4] transition-all duration-300 hover:bg-[#B99276] hover:text-[#151515] hover:shadow-[0_14px_30px_rgba(185,146,118,0.28)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#171717]/20 bg-transparent px-7 py-3.5 text-sm font-medium text-[#171717] transition-all duration-300 hover:border-[#171717] hover:bg-[#171717]/5"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 text-[#B99276] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Minimal factual metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#171717]/10 pt-6 text-xs text-[#77736F]"
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#B99276]" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="font-mono-label tracking-wider uppercase">
              LBS College, Harda • BCA Year 1
            </div>
          </motion.div>
        </div>

        {/* Right Column: Organic Asymmetric Portrait Frame */}
        <div className="order-1 -mt-2 flex justify-center lg:order-2 lg:col-span-5 lg:self-start lg:-mt-3 lg:justify-end">
          <motion.div
            style={{ y: imageParallaxY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[265px] sm:max-w-[305px] lg:max-w-[330px]"
          >
            {/* Rotating subtle geometric orbit */}
            <div
              aria-hidden="true"
              className="animate-slow-spin pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#B99276]/35 sm:-inset-5"
            />

            {/* Offset asymmetric bronze backdrop curve */}
            <div
              ref={decorRingRef}
              aria-hidden="true"
              className="organic-portrait-mask pointer-events-none absolute -right-3 -bottom-3 h-full w-full border border-[#B99276]/55 bg-[#B99276]/12"
            />

            {/* Main organic curved asymmetrical image mask */}
            <div className="organic-portrait-mask relative aspect-[4/4.4] w-full overflow-hidden border border-[#171717]/12 bg-[#EAE5DD] shadow-[0_28px_60px_rgba(23,23,23,0.12)]">
              <img
                src={portraitImg}
                alt="Jatin Nagar — Aspiring Frontend Developer"
                className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Subtle warm vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/25 via-transparent to-transparent"
              />
            </div>

            {/* Subtle floating architectural badge (top-left) */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="absolute -left-2 top-8 rounded-2xl border border-[#171717]/10 bg-[#F8F7F4]/92 px-4 py-2.5 shadow-[0_12px_28px_rgba(23,23,23,0.08)] backdrop-blur-md sm:-left-6"
            >
              <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#77736F] uppercase">
                Focus
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#171717]">
                Frontend &amp; React
              </p>
            </motion.div>

            {/* Subtle floating decorative badge (bottom-right) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="absolute -right-2 bottom-7 rounded-2xl border border-[#F8F7F4]/15 bg-[#151515]/92 px-4 py-2.5 text-[#F8F7F4] shadow-[0_14px_30px_rgba(21,21,21,0.2)] backdrop-blur-md sm:-right-4"
            >
              <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#B99276] uppercase">
                Location
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#F8F7F4]">
                Harda, M.P.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
