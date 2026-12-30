import { CONTACT_EMAIL, CONTACTS, SERVICES } from '../data/servicesData';

interface FooterProps {
  onSelectService: (serviceId: string) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-[#0B0818] text-[#D4CEE6] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <a
            href="#top"
            className="font-display font-semibold text-lg tracking-tight text-white whitespace-nowrap"
          >
            finvantasolutions<span className="text-[#E8436A]">.com</span>
          </a>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-normal text-[#D4CEE6]">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {service.shortTitle}
              </button>
            ))}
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
  );
}
