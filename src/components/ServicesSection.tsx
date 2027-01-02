import {
  Calculator,
  BarChart3,
  Code2,
  Globe,
  Check,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, type ServiceArea } from '../data/servicesData';

const SERVICE_PAGE_LINKS: Record<string, { label: string; href: string }[]> = {
  automation: [
    { label: 'Accounting Automation', href: '/services/accounting-automation/' },
    {
      label: 'Business Process Automation',
      href: '/services/business-process-automation/',
    },
  ],
  reporting: [
    { label: 'Financial Reporting & MIS', href: '/services/financial-reporting-mis/' },
  ],
  software: [
    {
      label: 'AI-Powered Business Solutions',
      href: '/services/ai-powered-business-solutions/',
    },
  ],
  websites: [
    { label: 'Website Development', href: '/services/website-development/' },
  ],
};

interface ServicesSectionProps {
  selectedFilter: string;
  onChangeFilter: (filterId: string) => void;
}

const ICONS: Record<ServiceArea['iconKey'], typeof Calculator> = {
  calculator: Calculator,
  chart: BarChart3,
  code: Code2,
  globe: Globe,
};

export default function ServicesSection({
  selectedFilter,
  onChangeFilter,
}: ServicesSectionProps) {
  const visibleServices =
    selectedFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.id === selectedFilter);

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F7F6FB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Interactive Service Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-sans text-sm font-medium text-[#D12F56] mb-2">
              Service Catalogue
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#110D24] leading-[1.15]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              What We Offer
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter service areas"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEDF7] border border-[#DFDBE9] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => onChangeFilter('all')}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8436A] ${
                selectedFilter === 'all'
                  ? 'text-white bg-gradient-to-r from-[#4F46E5] to-[#E8436A] shadow-sm'
                  : 'text-[#393253] hover:text-[#110D24]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span>All Services</span>
            </button>

            {SERVICES.map((service) => {
              const active = selectedFilter === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeFilter(service.id)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8436A] ${
                    active
                      ? 'text-white bg-gradient-to-r from-[#4F46E5] to-[#E8436A] shadow-sm'
                      : 'text-[#393253] hover:text-[#110D24]'
                  }`}
                >
                  <span>
                    {service.number}. {service.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Card Quick Summary Grid when viewing All */}
        {selectedFilter === 'all' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {SERVICES.map((service) => {
              const Icon = ICONS[service.iconKey];
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onChangeFilter(service.id)}
                  className="group text-left rounded-xl bg-white border border-[#DFDBE9] hover:border-[#E8436A]/50 p-5 transition-all duration-200 flex flex-col cursor-pointer hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#4F46E5]/8 focus-visible:outline-2 focus-visible:outline-[#E8436A]"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EEF0FF] text-[#4F46E5] group-hover:bg-gradient-to-br group-hover:from-[#4F46E5] group-hover:to-[#E8436A] group-hover:text-white transition-all flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#6A6185] tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <span className="font-display font-bold text-base text-[#110D24] leading-snug">
                    {service.title}
                  </span>
                  <p className="mt-2 text-xs sm:text-sm text-[#4F4768] leading-relaxed flex-1">
                    {service.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Detailed Service Specification Cards */}
        <div key={selectedFilter} className="space-y-8 animate-subtle-rise">
          {visibleServices.map((service) => {
            const Icon = ICONS[service.iconKey];
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="rounded-2xl bg-white border border-[#DFDBE9] overflow-hidden shadow-[0_8px_30px_-18px_rgba(17,13,36,0.12)]"
              >
                {/* Service Header */}
                <div className="p-6 sm:p-8 lg:p-10 bg-gradient-to-r from-[#EFEDF7]/80 via-[#F7F6FB] to-[#FDF0F3]/60 border-b border-[#DFDBE9] flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#E8436A] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#E8436A]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#D12F56] mb-1.5">
                      <span className="font-mono tabular-nums">
                        Service Area {service.number}
                      </span>
                      <span aria-hidden="true" className="text-[#B4ACC7]">
                        ·
                      </span>
                      <span className="text-[#4F46E5]">{service.tier}</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#110D24] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#393253] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Two Capability Columns */}
                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {service.columns.map((column) => (
                      <div key={column.heading}>
                        <h4 className="font-display font-bold text-sm tracking-wide text-[#110D24] pb-3 border-b border-[#DFDBE9] mb-4">
                          {column.heading}
                        </h4>
                        <ul className="space-y-3">
                          {column.items.map((item) => (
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

                  {/* Solution Examples */}
                  <div className="mt-9 pt-7 border-t border-[#EFEDF7] grid md:grid-cols-2 gap-5">
                    {service.examples.map((example) => (
                      <div
                        key={example.title}
                        className="rounded-xl bg-[#F7F6FB] border border-[#DFDBE9] p-5"
                      >
                        <p className="text-xs font-semibold text-[#4F46E5] mb-1.5">
                          Example · {example.title}
                        </p>
                        <p className="text-sm text-[#393253] leading-relaxed">
                          {example.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Typical Deliverables */}
                  <div className="mt-6 pt-5 border-t border-[#EFEDF7] flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 text-sm text-[#393253]">
                      <span className="font-display font-bold text-[#110D24] whitespace-nowrap shrink-0">
                        Typical deliverables:
                      </span>
                      <span>{service.deliverables}</span>
                    </div>

                    {SERVICE_PAGE_LINKS[service.id] && (
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {SERVICE_PAGE_LINKS[service.id].map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#D12F56] transition-colors whitespace-nowrap"
                          >
                            <span>View {link.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
