import {
  Layout,
  Palette,
  Server,
  HardDrive,
  Globe,
  Code2,
  Cpu,
  Database,
  CheckCircle2,
  ArrowUpRight,
  Zap,
} from 'lucide-react';

interface WebDevelopmentSectionProps {
  onOpenContact: () => void;
}

const wordpressStack = [
  { name: 'WordPress', role: 'CMS Platform', icon: Globe },
  { name: 'Elementor', role: 'Visual Builder', icon: Layout },
  { name: 'Astra Theme', role: 'Lightweight UI', icon: Palette },
  { name: 'Hostinger', role: 'Cloud Hosting', icon: Server },
  { name: 'cPanel', role: 'Server Control', icon: HardDrive },
];

const wordpressPoints = [
  'Pixel-perfect drag-and-drop pages built with Elementor Pro',
  'Ultra-fast, SEO-friendly layouts powered by Astra Theme',
  'Managed deployment & SSL setup on Hostinger and cPanel',
  'Easy content updates with zero technical maintenance',
];

const customStack = [
  { name: 'React', role: 'UI Library', icon: Code2 },
  { name: 'Next.js', role: 'Full-Stack SSR', icon: Zap },
  { name: 'TypeScript', role: 'Type Safety', icon: Cpu },
  { name: 'Node.js', role: 'Backend API', icon: Server },
  { name: 'MongoDB', role: 'NoSQL Database', icon: Database },
];

const customPoints = [
  'Modern, interactive interfaces built with React & Next.js',
  'End-to-end type safety with TypeScript across client & server',
  'Scalable REST & API backends engineered with Node.js',
  'High-speed, flexible data modeling using MongoDB',
];

export default function WebDevelopmentSection({ onOpenContact }: WebDevelopmentSectionProps) {
  return (
    <section id="web-development" className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider mb-4">
            Website Development
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900">
            Tailored <span className="brand-gradient-text">Web Solutions</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you need a fast, conversion-focused business website or a bespoke web
            application built for scale, we choose the right architecture for your goals.
          </p>
        </div>

        {/* Two-Column Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* LEFT SIDE: WordPress Website Development */}
          <div className="bg-white rounded-3xl border border-[#CEBBD9]/70 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Illustration */}
            <div className="bg-[#EDEAF3]/60 border-b border-[#EDEAF3] p-6">
              <img
                src="/images/wordpress-dev.jpg"
                alt="WordPress Website Development with Elementor, Astra Theme, Hostinger and cPanel"
                className="w-full h-60 object-cover rounded-2xl border border-[#CEBBD9]/60 bg-white"
              />
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#EDEAF3] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
                    CMS &amp; Managed Hosting
                  </span>
                  <span className="text-xs font-semibold text-[#AC90C1]">Rapid Launch</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  WordPress Websites
                </h3>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  High-converting corporate websites, portfolios, and landing pages built with{' '}
                  <strong className="text-slate-800">Elementor</strong> &amp;{' '}
                  <strong className="text-slate-800">Astra Theme</strong>, hosted reliably on{' '}
                  <strong className="text-slate-800">Hostinger</strong> and{' '}
                  <strong className="text-slate-800">cPanel</strong>.
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#AC90C1] mb-3">
                    WordPress Tech &amp; Hosting Stack
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {wordpressStack.map((tech) => {
                      const Icon = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#EDEAF3]/70 border border-[#CEBBD9]/70"
                        >
                          <Icon className="w-4 h-4 text-[#4E2B7B] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {tech.name}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{tech.role}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-2.5">
                  {wordpressPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#4E2B7B] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EDEAF3]">
                <button
                  onClick={onOpenContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Build a WordPress Site
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Custom Website Development */}
          <div className="bg-white rounded-3xl border border-[#CEBBD9]/70 shadow-sm hover:shadow-xl hover:border-[#4E2B7B] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Illustration */}
            <div className="bg-[#EDEAF3]/60 border-b border-[#EDEAF3] p-6">
              <img
                src="/images/custom-dev.jpg"
                alt="Custom Full-Stack Website Development with React, Next.js, TypeScript, Node.js and MongoDB"
                className="w-full h-60 object-cover rounded-2xl border border-[#CEBBD9]/60 bg-white"
              />
            </div>

            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#EDEAF3] text-[#6D4A9E] text-xs font-bold uppercase tracking-wider">
                    Full-Stack Engineering
                  </span>
                  <span className="text-xs font-semibold text-[#AC90C1]">Built for Scale</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Custom Websites &amp; Apps
                </h3>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  Bespoke, high-performance web applications engineered with{' '}
                  <strong className="text-slate-800">React, Next.js &amp; TypeScript</strong>,
                  backed by <strong className="text-slate-800">Node.js</strong> APIs and{' '}
                  <strong className="text-slate-800">MongoDB</strong> databases.
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#AC90C1] mb-3">
                    Modern Full-Stack Architecture
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {customStack.map((tech) => {
                      const Icon = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#EDEAF3]/70 border border-[#CEBBD9]/70"
                        >
                          <Icon className="w-4 h-4 text-[#6D4A9E] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {tech.name}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{tech.role}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-2.5">
                  {customPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#6D4A9E] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EDEAF3]">
                <button
                  onClick={onOpenContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Build a Custom Application
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
