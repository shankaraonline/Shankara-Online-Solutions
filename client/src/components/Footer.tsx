import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
}

export default function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#EDEAF3] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-6 border-b border-slate-100">
          <div className="space-y-3 max-w-md">
            <img
              src="/images/shankara-logo.png"
              alt="Shankara Online Solutions"
              className="h-11 w-auto object-contain"
            />
            <p className="text-sm text-slate-600 leading-relaxed">
              Building scalable digital products, custom full-stack web applications, WordPress
              websites, e-commerce platforms like Zensos, and purposeful media verticals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <a
              href="#our-work"
              className="text-sm font-semibold text-slate-600 hover:text-[#432874] transition-colors"
            >
              Our Work
            </a>
            <a
              href="#web-development"
              className="text-sm font-semibold text-slate-600 hover:text-[#432874] transition-colors"
            >
              Web Development
            </a>
            <a
              href="#zensos"
              className="text-sm font-semibold text-slate-600 hover:text-[#432874] transition-colors"
            >
              Zensos
            </a>
            <a
              href="#connect-inside-out"
              className="text-sm font-semibold text-slate-600 hover:text-[#432874] transition-colors"
            >
              Connect Inside Out
            </a>
            <a
              href="#task-flow"
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors"
            >
              Task Flow
            </a>
            <a
              href="#workframe"
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors"
            >
              WorkFrame
            </a>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white brand-gradient-bg hover:opacity-95 transition-all cursor-pointer"
            >
              Contact Us
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Shankara Online Solutions. All rights reserved.</p>
          <p>Crafted with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
