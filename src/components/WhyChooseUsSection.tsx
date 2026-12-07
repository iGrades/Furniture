import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

export function WhyChooseUsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-y border-[#532D16]/10 bg-[#F4EFEA] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Intro */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#A96C3E]">
                {siteConfig.whyChooseUs.label}
              </p>
              <h2
                id="why-choose-heading"
                className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] font-normal text-[#231710]"
              >
                {siteConfig.whyChooseUs.headline}
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-[#5C493E]">
                {siteConfig.whyChooseUs.intro}
              </p>
            </div>
          </motion.div>

          {/* Right Typographic Pillars List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#532D16]/14 border-y border-[#532D16]/14">
              {siteConfig.whyChooseUs.pillars.map((pillar, index) => (
                <motion.li
                  key={pillar.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6 sm:py-9"
                >
                  <span className="font-sans text-xs font-medium tracking-[0.1em] tabular-nums text-[#A96C3E] sm:col-span-2 sm:pt-1.5">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-[25px] leading-[1.2] font-normal text-[#231710] transition-colors duration-200 group-hover:text-[#532D16] sm:text-[28px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 max-w-[56ch] text-[14.5px] leading-[1.72] text-[#5C493E]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
