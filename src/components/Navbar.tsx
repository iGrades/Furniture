import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'border-b border-[#532D16]/12 bg-[#FAF8F5]/95 backdrop-blur-md'
            : 'border-b border-white/10 bg-[#1A100A]/25 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-20 lg:px-12">
          {/* Zone 1: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            aria-label={`${siteConfig.brand.name} — Back to top`}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <img
              src={siteConfig.brand.logoPath}
              alt=""
              aria-hidden="true"
              className={`h-10 w-auto object-contain transition-all duration-300 lg:h-11 ${
                isScrolled
                  ? ''
                  : 'drop-shadow-[0_1px_8px_rgba(250,248,245,0.28)]'
              }`}
            />
            <span
              className={`font-serif text-[21px] font-medium tracking-[0.02em] transition-colors duration-300 lg:text-[23px] ${
                isScrolled ? 'text-[#532D16]' : 'text-[#FAF8F5]'
              }`}
            >
              {siteConfig.brand.name}
            </span>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex lg:gap-10"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                    isScrolled
                      ? isActive
                        ? 'text-[#532D16]'
                        : 'text-[#665144] hover:text-[#231710]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left transition-transform duration-200 ${
                      isScrolled ? 'bg-[#A96C3E]' : 'bg-[#D4BFB1]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className={`hidden shrink-0 whitespace-nowrap px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 md:inline-flex md:items-center ${
                isScrolled
                  ? 'bg-[#532D16] text-[#FAF8F5] hover:bg-[#A96C3E]'
                  : 'border border-white/60 bg-white/10 text-white hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#231710]'
              }`}
            >
              Discuss a Project
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-11 w-11 items-center justify-center transition-colors duration-200 md:hidden ${
                isScrolled
                  ? 'text-[#231710] hover:bg-[#532D16]/8'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#FAF8F5] md:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#532D16]/12 px-5">
              <div className="flex items-center gap-2.5">
                <img
                  src={siteConfig.brand.logoPath}
                  alt=""
                  aria-hidden="true"
                  className="h-9 w-auto object-contain"
                />
                <span className="font-serif text-[20px] font-medium tracking-[0.02em] text-[#532D16]">
                  {siteConfig.brand.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center text-[#231710] hover:bg-[#532D16]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="flex flex-1 flex-col justify-between px-6 py-10"
            >
              <ul className="space-y-1">
                {siteConfig.navigation.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.28,
                      delay: shouldReduceMotion ? 0 : 0.04 * index,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-[#532D16]/10"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex min-h-[56px] items-center font-serif text-3xl font-normal text-[#231710] transition-colors hover:text-[#A96C3E]"
                    >
                      <span>{item.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-5 pt-8">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center bg-[#532D16] px-6 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF8F5] transition-colors hover:bg-[#A96C3E]"
                >
                  Discuss a Project
                </a>
                <p className="text-center text-xs text-[#665144]">
                  {siteConfig.brand.tagline}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
