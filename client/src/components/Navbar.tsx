import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'tools';
  onNavigateHome: (sectionId?: string) => void;
  onOpenToolsPage: () => void;
}

const CONTACT_URL = 'https://shankaraonline.com/contact/';

const navLinks = [
  { label: 'Our Work', sectionId: 'our-work' },
  { label: 'What We Build', sectionId: 'what-we-build' },
  { label: 'Web Development', sectionId: 'web-development' },
  { label: 'Zensos', sectionId: 'zensos' },
];

export default function Navbar({
  currentPage,
  onNavigateHome,
  onOpenToolsPage,
}: NavbarProps) {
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
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => onNavigateHome(link.sectionId)}
                className="text-sm font-semibold text-slate-600 hover:text-[#4E2B7B] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenToolsPage}
              className={`text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'tools'
                  ? 'text-[#4E2B7B] underline underline-offset-4'
                  : 'text-slate-600 hover:text-[#4E2B7B]'
              }`}
            >
              Our Tools
            </button>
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
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome(link.sectionId);
                }}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#4E2B7B] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenToolsPage();
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#4E2B7B] cursor-pointer"
            >
              Our Tools
            </button>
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
