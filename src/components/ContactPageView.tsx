import { Phone, Mail, ArrowRight, ChevronDown } from 'lucide-react';
import { CONTACT_EMAIL, CONTACTS } from '../data/servicesData';
import { ALL_SERVICE_PAGE_LIST, CONTACT_FAQS } from '../data/pagesData';
import SubPageShell from './SubPageShell';

export default function ContactPageView() {
  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Contact' },
      ]}
    >
      <section className="py-14 sm:py-20 bg-[#0B0818] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 animate-subtle-rise">
          <p className="font-sans text-sm font-medium text-[#FBBF24] mb-3">
            Contact finvantasolutions.com
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.45rem)', textWrap: 'balance' }}
          >
            Get in Touch to Discuss Your Requirement
          </h1>
          <div
            aria-hidden="true"
            className="w-16 h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#E8436A] to-[#FBBF24] rounded-full my-6"
          />
          <p className="font-sans text-base sm:text-lg text-[#EAE5F5] leading-relaxed max-w-[62ch]">
            Reach out directly by phone or email to discuss accounting automation,
            financial reporting, business process automation, custom software, or website
            requirements.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Direct Contacts */}
          <div className="grid md:grid-cols-3 gap-6">
            {CONTACTS.map((person) => (
              <div
                key={person.phoneDisplay}
                className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-7 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-sans text-xs font-semibold text-[#D12F56] mb-1">
                    Direct Phone
                  </p>
                  <h2 className="font-display font-bold text-xl text-[#110D24]">
                    {person.name}
                  </h2>
                  <p className="mt-1 font-mono text-base text-[#393253] tabular-nums">
                    {person.phoneDisplay}
                  </p>
                </div>
                <a
                  href={person.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#110D24] rounded-lg hover:bg-[#1E1640] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FBBF24]" />
                  Call {person.name.split(' ')[0]}
                </a>
              </div>
            ))}

            <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div>
                <p className="font-sans text-xs font-semibold text-[#4F46E5] mb-1">
                  Email Enquiry
                </p>
                <h2 className="font-display font-bold text-xl text-[#110D24]">
                  Email Our Team
                </h2>
                <p className="mt-1 text-sm text-[#393253] break-all">
                  {CONTACT_EMAIL}
                </p>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#E8436A] rounded-lg hover:bg-[#D12F56] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </div>
          </div>

          {/* Service links */}
          <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-8 lg:p-10">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-4">
              Services We Can Help With
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {ALL_SERVICE_PAGE_LIST.map((svc) => (
                <a
                  key={svc.slug}
                  href={svc.url}
                  className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F7F6FB] border border-[#DFDBE9] hover:border-[#E8436A]/50 transition-colors"
                >
                  <span className="font-display font-semibold text-sm text-[#110D24] group-hover:text-[#4F46E5] transition-colors">
                    {svc.navLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D12F56] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-8 lg:p-10">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#EFEDF7]">
              {CONTACT_FAQS.map((faq) => (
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
        </div>
      </section>
    </SubPageShell>
  );
}
