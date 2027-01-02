import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { CONTACT_EMAIL, CONTACTS } from '../data/servicesData';
import { ALL_SERVICE_PAGE_LIST } from '../data/pagesData';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubPageShellProps {
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}

export default function SubPageShell({ breadcrumbs, children }: SubPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6FB] text-[#110D24]">
      {/* Lightweight breadcrumb strip matching site branding */}
      <div className="bg-[#0B0818] text-[#D4CEE6] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            className="font-display font-semibold text-base tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            finvantasolutions<span className="text-[#E8436A]">.com</span>
          </a>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#C7C0DA]"
          >
            {breadcrumbs.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {item.href ? (
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-[#FBBF24] font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" aria-hidden="true" />
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <footer
        id="footer"
        className="bg-[#0B0818] text-[#D4CEE6] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <a
              href="/"
              className="font-display font-semibold text-lg tracking-tight text-white whitespace-nowrap"
            >
              finvantasolutions<span className="text-[#E8436A]">.com</span>
            </a>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-normal text-[#D4CEE6]"
            >
              <a href="/" className="hover:text-white transition-colors whitespace-nowrap">
                Home
              </a>
              {ALL_SERVICE_PAGE_LIST.map((page) => (
                <a
                  key={page.slug}
                  href={page.url}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {page.navLabel}
                </a>
              ))}
              <a href="/about/" className="hover:text-white transition-colors whitespace-nowrap">
                About
              </a>
              <a href="/contact/" className="hover:text-white transition-colors whitespace-nowrap">
                Contact
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-normal text-[#B6AECB]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span>Contact:</span>
              {CONTACTS.map((person) => (
                <span key={person.phoneDisplay} className="inline-flex items-center gap-4">
                  <a
                    href={person.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {person.name} —{' '}
                    <span className="font-mono tabular-nums">{person.phoneDisplay}</span>
                  </a>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                </span>
              ))}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-white transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <p className="text-[#8B82A6] whitespace-nowrap">
              © {new Date().getFullYear()} finvantasolutions.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
