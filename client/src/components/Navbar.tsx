import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
}

const CONTACT_URL = 'https://shankaraonline.com/contact/';
const OTHER_SERVICES_URL = 'https://shankaraonline.com/';

export default function Navbar({ onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* First Logo on White Background */}
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="flex items-center shrink-0 cursor-pointer"
          >
            <img
              src="/images/shankara-logo.png"
              alt="Shankara Online Solutions"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => onNavigateHome('what-we-build')}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              Our Products
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('web-development')}
              className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
            >
              Web Development
            </button>
            <a
              href={OTHER_SERVICES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors"
            >
              Other Services
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:shadow-lg transition-all"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('what-we-build');
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#4E2B7B] cursor-pointer"
            >
              Our Products
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('web-development');
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#4E2B7B] cursor-pointer"
            >
              Web Development
            </button>
            <a
              href={OTHER_SERVICES_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#4E2B7B]"
            >
              Other Services
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="pt-2">
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
