import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF8F5] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:pr-6"
          >
            <div>
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#A96C3E]">
                {siteConfig.about.label}
              </p>

              <h2
                id="about-heading"
                className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] font-normal text-[#231710]"
              >
                {siteConfig.about.headline}
              </h2>

              <div className="mt-8 space-y-5 text-[15.5px] leading-[1.78] text-[#4E3D33]">
                {siteConfig.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="max-w-[60ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Three Grounded Craft Disciplines */}
            <div className="mt-12 border-t border-[#532D16]/14 pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-7">
                {siteConfig.about.disciplines.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-serif text-[21px] font-medium text-[#532D16]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#665144]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Architectural Project Photograph Column */}
          <motion.figure
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="flex-1">
              <EditorialImage
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                containerClassName="aspect-[4/5] w-full lg:h-full lg:min-h-[540px]"
                fallbackLabel="Sampejas Furnitures"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between border-t border-[#532D16]/10 pt-3 text-xs text-[#665144]">
              <span>{siteConfig.about.caption}</span>
              <span className="text-[#907462]">Custom Joinery</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
