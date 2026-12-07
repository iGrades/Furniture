import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#1D130D] lg:min-h-screen"
    >
      {/* Full-bleed Architectural Background Image */}
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.04, opacity: 0.92 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <EditorialImage
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          priority
          containerClassName="h-full w-full"
          className="object-center"
        />
      </motion.div>

      {/* Measured Contrast Scrims for High-Contrast Editorial Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1A100A]/82 via-[#1A100A]/48 to-[#1A100A]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/80 via-transparent to-[#1A100A]/30"
      />

      {/* Editorial Foreground Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-32 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13px] font-medium tracking-[0.06em] text-[#D4BFB1]"
          >
            {siteConfig.hero.kicker}
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.78, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-[clamp(2.5rem,5.2vw,4.65rem)] leading-[1.06] font-normal tracking-[-0.01em] text-[#FAF8F5]"
          >
            {siteConfig.hero.headline}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-[15.5px] leading-[1.7] font-normal tracking-[0.01em] text-[#F0E8E1]/90 sm:text-[17px]"
          >
            {siteConfig.hero.supportingText}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('#work')}
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-[#FAF8F5] px-7 py-3.5 text-[13.5px] font-medium tracking-[0.04em] text-[#231710] transition-colors duration-200 hover:bg-[#A96C3E] hover:text-[#FAF8F5]"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap border border-[#FAF8F5]/55 bg-[#1A100A]/25 px-7 py-3.5 text-[13.5px] font-medium tracking-[0.04em] text-[#FAF8F5] backdrop-blur-xs transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-[#FAF8F5]/12"
            >
              Discuss a Project
            </button>
          </motion.div>
        </div>

        {/* Quiet Editorial Scroll Anchor */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: 0.65 }}
          className="mt-14 hidden items-center justify-between border-t border-white/15 pt-6 sm:flex lg:mt-20"
        >
          <p className="text-xs tracking-[0.08em] text-[#D4BFB1]/90">
            Custom Design · Production · Installation
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            className="group inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#FAF8F5]/80 transition-colors hover:text-white"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
