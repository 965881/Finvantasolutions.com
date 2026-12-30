import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { WHO_WE_SUPPORT } from '../data/servicesData';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 overflow-hidden bg-[#110D24] text-white"
    >
      {/* Eye-catching layered midnight indigo, iris & coral ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B0818] via-[#1B1245] to-[#2B1659]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[560px] h-[560px] rounded-full bg-[#E8436A]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[480px] h-[360px] rounded-full bg-[#4F46E5]/30 blur-[100px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FBBF24] mb-4">
            finvantasolutions.com · Business Technology &amp; Automation
          </p>

          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
              textWrap: 'balance',
            }}
          >
            Services{' '}
            <span className="bg-gradient-to-r from-[#FF7597] via-[#E8436A] to-[#FBBF24] bg-clip-text text-transparent">
              We Provide
            </span>
          </h1>

          {/* Signature coral hairline rule */}
          <div className="w-16 h-[3px] bg-gradient-to-r from-[#E8436A] to-[#FBBF24] rounded-full my-6" aria-hidden="true" />

          <p className="text-base sm:text-xl text-[#E2DCF3] leading-relaxed max-w-[60ch]">
            Practical digital solutions for accounting firms and growing businesses.
            We help streamline operations through automation, insightful reporting,
            custom software and website solutions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E8436A] rounded-lg hover:bg-[#D12F56] active:scale-[0.98] transition-all duration-150 shadow-lg shadow-[#E8436A]/25 whitespace-nowrap shrink-0"
            >
              Browse Services
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Clean typographic Who We Support row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
        >
          <span className="text-xs font-semibold tracking-wide text-[#FBBF24] whitespace-nowrap shrink-0">
            Who We Support
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[#F3F0FA]">
            {WHO_WE_SUPPORT.map((group, idx) => (
              <span key={group} className="inline-flex items-center gap-3">
                <span>{group}</span>
                {idx < WHO_WE_SUPPORT.length - 1 && (
                  <span aria-hidden="true" className="text-white/35 font-normal">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
