import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [serviceType, setServiceType] = useState(siteConfig.services[0].title);
  const [projectNote, setProjectNote] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  const directWhatsAppHref = buildWhatsAppUrl();

  const buildProjectMessage = () => {
    const parts = [
      `Hello ${siteConfig.brand.name},`,
      name.trim() ? `My name is ${name.trim()}.` : '',
      `I would like to discuss a ${serviceType} project.`,
      projectNote.trim() ? `Project details: ${projectNote.trim()}` : '',
    ].filter(Boolean);
    return parts.join(' ');
  };

  const handlePrepareBrief = (event: FormEvent) => {
    event.preventDefault();
    const url = buildWhatsAppUrl(buildProjectMessage());
    setPreparedLink(url);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const mailtoInquiryHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${serviceType}`
  )}&body=${encodeURIComponent(buildProjectMessage())}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#532D16] py-24 text-[#FAF8F5] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Closing Headline & Direct Contact Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#D4BFB1]">
                {siteConfig.contactSection.label}
              </p>

              <h2
                id="contact-heading"
                className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.9rem)] leading-[1.06] font-normal text-[#FAF8F5]"
              >
                {siteConfig.contactSection.headline}
              </h2>

              <p className="mt-6 max-w-lg text-[15.5px] leading-[1.75] tracking-[0.01em] text-[#EFE5DC]/88">
                {siteConfig.contactSection.supportingText}
              </p>

              {/* Primary WhatsApp CTA */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] shrink-0 items-center gap-3 whitespace-nowrap bg-[#FAF8F5] px-7 py-3.5 text-[13.5px] font-medium tracking-[0.04em] text-[#231710] transition-colors duration-200 hover:bg-[#D4BFB1]"
                >
                  <MessageCircle className="h-4 w-4 text-[#532D16]" />
                  <span>Contact via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-[50px] shrink-0 items-center whitespace-nowrap border border-[#D4BFB1]/40 px-6 py-3.5 text-[13.5px] font-medium tracking-[0.04em] text-[#FAF8F5] transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-white/8"
                >
                  Send an Email
                </a>
              </div>
            </div>

            {/* Structured Contact Information List */}
            <dl className="mt-14 divide-y divide-[#D4BFB1]/20 border-t border-[#D4BFB1]/20">
              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-[13px] tracking-[0.03em] text-[#D4BFB1]">
                  Phone
                </dt>
                <dd className="flex items-center gap-3">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="text-[15px] tracking-[0.02em] text-[#FAF8F5] transition-colors hover:text-[#D4BFB1]"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteConfig.contact.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 items-center justify-center text-[#D4BFB1] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-[13px] tracking-[0.03em] text-[#D4BFB1]">
                  Email
                </dt>
                <dd className="flex items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[15px] tracking-[0.02em] text-[#FAF8F5] transition-colors hover:text-[#D4BFB1]"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteConfig.contact.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 items-center justify-center text-[#D4BFB1] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-[13px] tracking-[0.03em] text-[#D4BFB1]">
                  Location
                </dt>
                <dd className="text-[15px] tracking-[0.01em] text-[#FAF8F5]/90 sm:text-right">
                  {siteConfig.contact.location}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Minimalist Project Brief Composer */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#D4BFB1]/22 bg-[#472511]/80 p-7 sm:p-10 lg:col-span-6 lg:p-12"
          >
            <h3 className="font-serif text-[28px] font-normal text-[#FAF8F5] sm:text-[32px]">
              Outline Your Project
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#D4BFB1]">
              Share a quick summary of what you need and continue directly on WhatsApp or email.
            </p>

            <form onSubmit={handlePrepareBrief} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-[13px] tracking-[0.02em] text-[#D4BFB1]"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setPreparedLink(null);
                  }}
                  placeholder="Enter your name"
                  className="mt-2 w-full border-b border-[#D4BFB1]/35 bg-transparent py-3 text-[15px] text-[#FAF8F5] placeholder:text-[#D4BFB1]/50 focus:border-[#FAF8F5] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-[13px] tracking-[0.02em] text-[#D4BFB1]"
                >
                  Furniture Category
                </label>
                <select
                  id="inquiry-service"
                  value={serviceType}
                  onChange={(e) => {
                    setServiceType(e.target.value);
                    setPreparedLink(null);
                  }}
                  className="mt-2 w-full border-b border-[#D4BFB1]/35 bg-[#472511] py-3 text-[15px] text-[#FAF8F5] focus:border-[#FAF8F5] focus:outline-none"
                >
                  {siteConfig.services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-[13px] tracking-[0.02em] text-[#D4BFB1]"
                >
                  Space &amp; Requirements
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={projectNote}
                  onChange={(e) => {
                    setProjectNote(e.target.value);
                    setPreparedLink(null);
                  }}
                  placeholder="Tell us about your room, approximate dimensions, or preferred finish..."
                  className="mt-2 w-full resize-none border-b border-[#D4BFB1]/35 bg-transparent py-3 text-[15px] text-[#FAF8F5] placeholder:text-[#D4BFB1]/50 focus:border-[#FAF8F5] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href={buildWhatsAppUrl(buildProjectMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setPreparedLink(buildWhatsAppUrl(buildProjectMessage()))}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#A96C3E] px-6 py-3 text-[13.5px] font-medium tracking-[0.04em] text-[#FAF8F5] transition-colors duration-200 hover:bg-[#BA7B4A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Continue on WhatsApp</span>
                </a>

                <a
                  href={mailtoInquiryHref}
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#D4BFB1]/35 px-6 py-3 text-[13.5px] font-medium tracking-[0.04em] text-[#FAF8F5] transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-white/8"
                >
                  Compose Email
                </a>
              </div>

              {preparedLink && (
                <p className="text-xs text-[#D4BFB1]" role="status">
                  Your inquiry message has been prepared for {serviceType}.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
