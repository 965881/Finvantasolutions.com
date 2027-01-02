import { ArrowRight, ChevronDown } from 'lucide-react';
import { WHO_WE_SUPPORT } from '../data/servicesData';
import {
  ABOUT_FAQS,
  ALL_SERVICE_PAGE_LIST,
  HOW_WE_WORK,
} from '../data/pagesData';
import SubPageShell from './SubPageShell';

export default function AboutPageView() {
  return (
    <SubPageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'About Us' },
      ]}
    >
      <section className="py-14 sm:py-20 bg-[#0B0818] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 animate-subtle-rise">
          <p className="font-sans text-sm font-medium text-[#FBBF24] mb-3">
            About finvantasolutions.com
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.45rem)', textWrap: 'balance' }}
          >
            Practical Digital Solutions for Accounting Firms &amp; Growing Businesses
          </h1>
          <div
            aria-hidden="true"
            className="w-16 h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#E8436A] to-[#FBBF24] rounded-full my-6"
          />
          <p className="font-sans text-base sm:text-lg text-[#EAE5F5] leading-relaxed max-w-[64ch]">
            We help businesses reduce repetitive manual work, improve the quality of
            financial reporting, and organise day-to-day operations through automation,
            dashboards, custom applications, and website solutions.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Who We Support */}
          <div className="rounded-2xl bg-white border border-[#DFDBE9] p-6 sm:p-8 lg:p-10">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-3">
              Who We Support
            </h2>
            <p className="text-sm sm:text-base text-[#393253] leading-relaxed max-w-[68ch] mb-6">
              Our solutions are designed around the workflows of finance teams,
              practices, and service-led organisations seeking clearer reporting and
              dependable day-to-day tools.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WHO_WE_SUPPORT.map((group) => (
                <div
                  key={group}
                  className="rounded-xl bg-[#F7F6FB] border border-[#DFDBE9] px-5 py-4 font-display font-semibold text-sm text-[#110D24]"
                >
                  {group}
                </div>
              ))}
            </div>
          </div>

          {/* How We Work */}
          <div>
            <p className="font-sans text-sm font-medium text-[#D12F56] mb-2">
              Our Approach
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#110D24] mb-6">
              How We Work
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW_WE_WORK.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white border border-[#DFDBE9] p-6"
                >
                  <p className="font-mono text-xs font-semibold text-[#D12F56] tabular-nums mb-2">
                    Step {step.number}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#110D24]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4F4768] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Flexible Approach */}
          <div className="rounded-2xl bg-gradient-to-r from-[#EFEDF7] via-[#F7F6FB] to-[#FDF0F3] border border-[#DFDBE9] p-6 sm:p-8 lg:p-10">
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-3">
              A Flexible, Requirement-Led Approach
            </h2>
            <p className="text-sm sm:text-base text-[#393253] leading-relaxed max-w-[70ch]">
              Every business has a different process. We scope each assignment based on
              the required features, data sources, integrations, complexity, and support
              needs. Services can be delivered as a one-time project or as ongoing
              maintenance and improvement.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h2 className="font-display font-bold text-2xl text-[#110D24] mb-4">
              Core &amp; Supporting Services
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_SERVICE_PAGE_LIST.map((svc) => (
                <a
                  key={svc.slug}
                  href={svc.url}
                  className="group rounded-xl bg-white border border-[#DFDBE9] hover:border-[#E8436A]/50 p-5 transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-display font-bold text-base text-[#110D24] group-hover:text-[#4F46E5] transition-colors">
                      {svc.navLabel}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4F4768] leading-relaxed">
                      {svc.intro}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D12F56]">
                    Explore service
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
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
              {ABOUT_FAQS.map((faq) => (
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
