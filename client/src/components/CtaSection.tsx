import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SiHostinger } from 'react-icons/si';

const CONTACT_URL = 'https://shankaraonline.com/contact/';

export default function CtaSection() {
  return (
    <section className="py-14 sm:py-20 bg-white border-t border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B0742] via-[#2A0E5C] to-[#4E2B7B] p-8 sm:p-12 lg:p-14 text-white shadow-xl">
          {/* Subtle decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#AC90C1]/20 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              {/* Hostinger Partnership Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs">
                <SiHostinger className="w-4 h-4 text-[#AC90C1] shrink-0" />
                <span className="text-xs font-bold tracking-wider uppercase text-[#EDEAF3]">
                  Official Hostinger Partner
                </span>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Ready to Launch Your Website or{' '}
                <span className="text-[#AC90C1]">Scale Your Business Online?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#EDEAF3]/85 leading-relaxed">
                From high-speed websites backed by our official{' '}
                <strong className="text-white">Hostinger partnership</strong> to custom web
                applications and in-house business tools, let’s build the right solution for you.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-[#4E2B7B] bg-white shadow-lg shadow-black/20 hover:bg-[#EDEAF3] hover:-translate-y-0.5 transition-all"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
