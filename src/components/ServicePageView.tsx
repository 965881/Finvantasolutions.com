import { useState } from 'react';
import { Check, ArrowRight, Phone, Mail, ChevronDown } from 'lucide-react';
import heroBackgroundImage from '../assets/images/automation_workflow_contrast_1798641054274.jpg';
import { CONTACT_EMAIL, CONTACTS } from '../data/servicesData';
import { SERVICE_PAGES, type ServicePageData } from '../data/pagesData';
import SubPageShell from './SubPageShell';

interface ServicePageViewProps {
  page: ServicePageData;
}

export default function ServicePageView({ page }: ServicePageViewProps) {
  const [imageError, setImageError] = useState(false);
  const relatedPages = page.relatedSlugs
    .map((slug) => SERVICE_PAGES[slug])
    .filter(Boolean);

  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/#services' },
        { label: page.navLabel },
      ]}
    >
      {/* Hero section */}
      <section className="relative py-14 sm:py-20 bg-[#0B0818] text-white overflow-hidden">
        {!imageError && (
          <img
            src={heroBackgroundImage}
            alt="Abstract glowing indigo, coral, and amber pathways representing automated business workflows"
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-45"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0818]/95 via-[#110D24]/88 to-[#1B1245]/75"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 animate-subtle-rise">
          <p className="font-sans text-sm font-medium text-[#FBBF24] mb-3">
            {page.kicker}
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.45rem)', textWrap: 'balance' }}
          >
            {page.h1}
          </h1>
          <div
            aria-hidden="true"
            className="w-16 h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#E8436A] to-[#FBBF24] rounded-full my-6"
          />
          <p className="font-sans text-base sm:text-lg text-[#EAE5F5] leading-relaxed max-w-[62ch]">
            {page.intro}
          </p>
          <p className="mt-4 font-sans text-sm sm:text-base text-[#D4CEE6] leading-relaxed max-w-[62ch]">
            {page.overview}
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_-18px_rgba(17,13,36,0.12)]">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-6">
              What Is Included
            </h2>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {page.capabilities.map((group) => (
                <div key={group.heading}>
                  <h3 className="font-display font-bold text-sm tracking-wide text-[#110D24] pb-3 border-b border-[#DFDBE9] mb-4">
                    {group.heading}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#393253] leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#E8436A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#EFEDF7] text-sm text-[#393253]">
              <span className="font-display font-bold text-[#110D24]">
                Typical deliverables:{' '}
              </span>
              {page.deliverables}
            </div>
          </div>

          {/* Typical Engagement Examples */}
          <div>
            <p className="font-sans text-sm font-medium text-[#D12F56] mb-2">
              Typical Engagement Examples
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#110D24] mb-3">
              How Businesses Apply This Service
            </h2>
            <p className="text-sm text-[#4F4768] max-w-[65ch] mb-6">
              Illustrative engagement formats from our service catalogue showing how
              these solutions are typically structured (not named client case studies).
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {page.examples.map((ex) => (
                <article
                  key={ex.title}
                  className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-7"
                >
                  <h3 className="font-display font-bold text-lg text-[#110D24]">
                    {ex.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4F4768] leading-relaxed">
                    {ex.scenario}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#EFEDF7] text-sm text-[#393253] leading-relaxed">
                    {ex.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-8 lg:p-10">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#EFEDF7]">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-base text-[#110D24] hover:text-[#4F46E5] transition-colors">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-[#6A6185] shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm text-[#393253] leading-relaxed max-w-[70ch]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Clear Enquiry CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#110D24] via-[#1B1245] to-[#2B1659] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-2xl text-white">
                Discuss {page.navLabel}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#D4CEE6] leading-relaxed">
                Reach out to share your current workflow or reporting requirement and
                we will outline a practical scope.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CONTACTS[0].phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E8436A] rounded-lg hover:bg-[#D12F56] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                {CONTACTS[0].name}: {CONTACTS[0].phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-white/10 border border-white/20 rounded-lg hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#FBBF24]" />
                Email Us
              </a>
            </div>
          </div>

          {/* Related Services internal links */}
          <div>
            <h2 className="font-display font-bold text-xl text-[#110D24] mb-4">
              Explore Related Services
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedPages.map((rel) => (
                <a
                  key={rel.slug}
                  href={rel.url}
                  className="group rounded-xl bg-white border border-[#DFDBE9] hover:border-[#E8436A]/50 p-5 transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-display font-bold text-base text-[#110D24] group-hover:text-[#4F46E5] transition-colors">
                      {rel.navLabel}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4F4768] leading-relaxed">
                      {rel.intro}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D12F56]">
                    View service
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
