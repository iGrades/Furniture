import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioCategory, siteConfig } from '../config/siteConfig';
import { EditorialImage } from './EditorialImage';

interface ServicesSectionProps {
  onSelectCategory: (category: PortfolioCategory) => void;
}

export function ServicesSection({ onSelectCategory }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleViewWork = (category: PortfolioCategory) => {
    onSelectCategory(category);
    const portfolioEl = document.querySelector('#work');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  // Pair services into 3 asymmetrical architectural rows (2 items per row)
  const rows = [
    { items: [siteConfig.services[0], siteConfig.services[1]], split: ['lg:col-span-5', 'lg:col-span-7'] },
    { items: [siteConfig.services[2], siteConfig.services[3]], split: ['lg:col-span-6', 'lg:col-span-6'] },
    { items: [siteConfig.services[4], siteConfig.services[5]], split: ['lg:col-span-5', 'lg:col-span-7'] },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-[#532D16]/10 bg-[#F4EFEA] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#532D16]/14 pb-12 lg:grid-cols-12 lg:items-end lg:pb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#A96C3E]">
              Services
            </p>
            <h2
              id="services-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] font-normal text-[#231710]"
            >
              Furniture Tailored to Every Space.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#5C493E] lg:col-span-5 lg:justify-self-end">
            Each service covers full measurement, custom production, and neat on-site
            installation for residential and commercial interiors.
          </p>
        </div>

        {/* Image-Led Asymmetrical Editorial Showcase */}
        <div className="mt-14 space-y-16 lg:mt-16 lg:space-y-20">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
            >
              {row.items.map((service, itemIndex) => {
                const colSpan = row.split[itemIndex];
                const aspectClass =
                  rowIndex === 1
                    ? 'aspect-[4/3]'
                    : itemIndex === 0
                      ? 'aspect-[4/4.3] lg:aspect-[4/4.6]'
                      : 'aspect-[4/3] lg:aspect-[16/11.8]';

                return (
                  <motion.article
                    key={service.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.72,
                      delay: shouldReduceMotion ? 0 : itemIndex * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group flex flex-col ${colSpan}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleViewWork(service.portfolioCategory)}
                      aria-label={`View ${service.title} in portfolio`}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#A96C3E]"
                    >
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        hoverZoom
                        containerClassName={`w-full ${aspectClass}`}
                        fallbackLabel={service.title}
                      />
                    </button>

                    <div className="mt-6 flex flex-1 flex-col justify-between border-t border-[#532D16]/14 pt-5">
                      <div>
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-[26px] leading-[1.2] font-normal text-[#231710] sm:text-[29px]">
                            {service.title}
                          </h3>
                          <span className="shrink-0 font-sans text-xs font-medium tabular-nums text-[#907462]">
                            {service.number}
                          </span>
                        </div>
                        <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.7] text-[#5C493E]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => handleViewWork(service.portfolioCategory)}
                          className="group/link inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium tracking-[0.03em] text-[#532D16] transition-colors duration-200 hover:text-[#A96C3E]"
                        >
                          <span>View related projects</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
