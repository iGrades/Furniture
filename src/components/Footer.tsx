import { useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const validSocialLinks = siteConfig.socialLinks.filter(
    (item) => item.href && item.href.trim().length > 0
  );

  const handleLinkClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer className="border-t border-[#532D16]/12 bg-[#FAF8F5] text-[#231710]">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              aria-label={`${siteConfig.brand.name} — Back to top`}
              className="inline-flex items-center gap-3.5"
            >
              <img
                src={siteConfig.brand.logoPath}
                alt=""
                aria-hidden="true"
                className="h-14 w-auto object-contain sm:h-16"
              />
              <div>
                <span className="block font-serif text-[26px] leading-none font-medium tracking-[0.02em] text-[#532D16] sm:text-[28px]">
                  {siteConfig.brand.name}
                </span>
                <span className="mt-1.5 block font-serif text-[14px] italic text-[#A96C3E]">
                  {siteConfig.brand.tagline}
                </span>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#5C493E]">
              {siteConfig.brand.footerDescription}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[13px] font-medium tracking-[0.04em] text-[#907462]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="inline-block text-[14.5px] text-[#3F2E24] transition-colors duration-200 hover:text-[#A96C3E]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[13px] font-medium tracking-[0.04em] text-[#907462]">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-[14.5px] text-[#3F2E24]">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors duration-200 hover:text-[#A96C3E]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors duration-200 hover:text-[#A96C3E]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="text-[#5C493E]">{siteConfig.contact.location}</li>
            </ul>

            {validSocialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#532D16]/10 pt-5">
                {validSocialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-medium text-[#532D16] transition-colors duration-200 hover:text-[#A96C3E]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#532D16]/12 pt-7 text-xs text-[#665144] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>{siteConfig.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
