import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenToolsPage: () => void;
}

const CONTACT_URL = 'https://shankaraonline.com/contact/';

export default function Footer({ onNavigateHome, onOpenToolsPage }: FooterProps) {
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
              Building scalable digital products, custom web applications, CMS websites,
              e-commerce platforms like ZENSOS, and practical internal business tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => onNavigateHome('our-work')}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              Our Work
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('web-development')}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              Web Development
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('zensos')}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              ZENSOS
            </button>
            <button
              type="button"
              onClick={onOpenToolsPage}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              Our Tools
            </button>
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white brand-gradient-bg hover:opacity-95 transition-all"
            >
              Contact Us
              <ArrowUpRight className="w-4 h-4" />
            </a>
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
