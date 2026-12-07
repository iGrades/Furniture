import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PortfolioProject } from '../config/siteConfig';

interface LightboxProps {
  projects: PortfolioProject[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({
  projects,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;
  const activeProject = isOpen ? projects[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && projects.length > 1) {
        onNavigate((activeIndex + 1) % projects.length);
      } else if (event.key === 'ArrowLeft' && projects.length > 1) {
        onNavigate((activeIndex - 1 + projects.length) % projects.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, projects.length, onClose, onNavigate]);

  const handlePrev = () => {
    if (activeIndex === null || projects.length <= 1) return;
    onNavigate((activeIndex - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    if (activeIndex === null || projects.length <= 1) return;
    onNavigate((activeIndex + 1) % projects.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeProject && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Project photograph: ${activeProject.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#150F0B]/96 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Top Bar: Counter + Close */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.12em] text-[#D4BFB1]">
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(projects.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.category}</span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close full-screen viewer"
              className="inline-flex h-11 items-center gap-2 border border-white/20 px-4 text-xs font-medium tracking-[0.08em] text-[#FAF8F5] transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-white/10"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center Media Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1440px] flex-1 items-center justify-center"
          >
            {projects.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project photograph"
                className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/15 bg-[#150F0B]/70 text-[#FAF8F5] transition-colors duration-200 hover:border-[#D4BFB1] hover:bg-[#532D16]/80 sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex max-h-[72vh] w-full items-center justify-center px-14 sm:px-20"
              >
                <img
                  src={activeProject.image}
                  alt={activeProject.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            {projects.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project photograph"
                className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/15 bg-[#150F0B]/70 text-[#FAF8F5] transition-colors duration-200 hover:border-[#D4BFB1] hover:bg-[#532D16]/80 sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-2 border-t border-white/12 pt-4 sm:flex-row sm:items-end"
          >
            <div>
              <h3 className="font-serif text-2xl font-normal text-[#FAF8F5] sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-[#D4BFB1]">
                {activeProject.detail}
              </p>
            </div>
            <p className="hidden shrink-0 text-xs text-white/45 sm:block">
              Use arrow keys or Esc
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
