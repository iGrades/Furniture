import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PortfolioCategory,
  PortfolioProject,
  siteConfig,
} from '../config/siteConfig';
import { EditorialImage } from './EditorialImage';
import { Lightbox } from './Lightbox';

interface PortfolioSectionProps {
  selectedCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
}

export function PortfolioSection({
  selectedCategory,
  onSelectCategory,
}: PortfolioSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? siteConfig.portfolioProjects
      : siteConfig.portfolioProjects.filter(
          (project) => project.category === selectedCategory
        );

  const getCategoryCount = (category: PortfolioCategory) => {
    if (category === 'All') return siteConfig.portfolioProjects.length;
    return siteConfig.portfolioProjects.filter((p) => p.category === category).length;
  };

  const getItemGridClasses = (
    project: PortfolioProject,
    index: number,
    total: number
  ): { colClass: string; aspectClass: string } => {
    // When filtered to 1 item, feature it heroically across a refined centered architectural span
    if (total === 1) {
      return {
        colClass: 'md:col-span-12 lg:col-span-10 lg:col-start-2',
        aspectClass:
          project.layout === 'tall-portrait'
            ? 'aspect-[4/4.2] sm:aspect-[16/10]'
            : 'aspect-[16/10]',
      };
    }

    // When filtered to 2-3 items, create a clean asymmetrical architectural spread
    if (total <= 3) {
      if (index === 0) {
        return {
          colClass: 'md:col-span-12 lg:col-span-7',
          aspectClass: 'aspect-[16/10.5]',
        };
      }
      if (index === 1) {
        return {
          colClass: 'md:col-span-6 lg:col-span-5',
          aspectClass: 'aspect-[4/4.3] lg:aspect-[4/4.6]',
        };
      }
      return {
        colClass: 'md:col-span-6 lg:col-span-12',
        aspectClass: 'aspect-[16/9] lg:aspect-[21/9]',
      };
    }

    // Full asymmetrical editorial layout (6 items in curated rhythm)
    switch (index % 6) {
      case 0:
        return {
          colClass: 'md:col-span-5 lg:col-span-5',
          aspectClass: 'aspect-[3/3.6] lg:aspect-[3/3.75]',
        };
      case 1:
        return {
          colClass: 'md:col-span-7 lg:col-span-7',
          aspectClass: 'aspect-[4/3] lg:aspect-[16/11.5]',
        };
      case 2:
        return {
          colClass: 'md:col-span-6 lg:col-span-6',
          aspectClass: 'aspect-[4/3]',
        };
      case 3:
        return {
          colClass: 'md:col-span-6 lg:col-span-6',
          aspectClass: 'aspect-[4/3]',
        };
      case 4:
        return {
          colClass: 'md:col-span-5 lg:col-span-4',
          aspectClass: 'aspect-[3/3.7]',
        };
      case 5:
      default:
        return {
          colClass: 'md:col-span-7 lg:col-span-8',
          aspectClass: 'aspect-[16/10.5] lg:aspect-[16/9.6]',
        };
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="bg-[#FAF8F5] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#532D16]/14 pb-10 lg:flex-row lg:items-end lg:pb-12">
          <div>
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#A96C3E]">
              Selected Projects
            </p>
            <h2
              id="portfolio-heading"
              className="mt-4 font-serif text-[clamp(2.1rem,3.8vw,3.6rem)] leading-[1.08] font-normal text-[#231710]"
            >
              Our Work in Focus.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by furniture category"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-8"
          >
            {siteConfig.portfolioCategories.map((category) => {
              const isSelected = selectedCategory === category;
              const count = getCategoryCount(category);

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative min-h-[40px] shrink-0 whitespace-nowrap py-2 text-[13.5px] font-medium tracking-[0.02em] transition-colors duration-200 ${
                    isSelected
                      ? 'text-[#532D16]'
                      : 'text-[#6E594C] hover:text-[#231710]'
                  }`}
                >
                  <span>{category === 'All' ? 'All Projects' : category}</span>
                  <span className="ml-1.5 text-[11px] tabular-nums text-[#907462]">
                    {String(count).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#A96C3E] transition-transform duration-200 ${
                      isSelected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 lg:mt-14 lg:gap-x-10 lg:gap-y-16">
          {filteredProjects.map((project, index) => {
            const { colClass, aspectClass } = getItemGridClasses(
              project,
              index,
              filteredProjects.length
            );

            return (
              <motion.figure
                key={`${selectedCategory}-${project.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col ${colClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Inspect ${project.title} in full-screen gallery`}
                  className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#A96C3E]"
                >
                  <EditorialImage
                    src={project.image}
                    alt={project.alt}
                    hoverZoom
                    containerClassName={`w-full ${aspectClass}`}
                    fallbackLabel={project.title}
                  />

                  {/* Subtle Architectural Expand Affordance on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#1A100A]/0 transition-colors duration-300 group-hover:bg-[#1A100A]/12"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#FAF8F5]/92 px-3 py-1.5 text-[11.5px] font-medium tracking-[0.04em] text-[#231710] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <span>View full image</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>

                <figcaption className="mt-4 flex flex-col gap-1.5 border-t border-[#532D16]/12 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[23px] leading-[1.2] font-normal text-[#231710] sm:text-[26px]">
                      {project.title}
                    </h3>
                    <span className="text-xs tracking-[0.06em] text-[#907462]">
                      {project.category}
                    </span>
                  </div>
                  <p className="max-w-[56ch] text-[13.5px] leading-[1.65] text-[#665144]">
                    {project.detail}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      <Lightbox
        projects={filteredProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </section>
  );
}
