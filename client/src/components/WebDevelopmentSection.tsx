import {
  Layout,
  ShoppingBag,
  Server,
  HardDrive,
  Globe,
  Sparkles,
  Code2,
  Cpu,
  Database,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Cloud,
  MessageCircle,
} from 'lucide-react';

interface WebDevelopmentSectionProps {
  onOpenContact: () => void;
}

const platformStack = [
  { name: 'WordPress', role: 'Visual Layouts', icon: Globe },
  { name: 'Shopify', role: 'Online Stores', icon: ShoppingBag },
  { name: 'Wix', role: 'Business Sites', icon: Layout },
  { name: 'Hostinger', role: 'Cloud Hosting', icon: Server },
  { name: 'cPanel', role: 'Domain & Server', icon: HardDrive },
  { name: 'SEO & Speed', role: 'Launch Ready', icon: Sparkles },
];

const platformPoints = [
  'Mobile-first design with WhatsApp & lead inquiry integration',
  'Complete domain, SSL certificate & reliable hosting setup',
  'Easy-to-edit dashboard so your team can update content anytime',
];

const customStack = [
  { name: 'React', role: 'Modern Interfaces', icon: Code2 },
  { name: 'Next.js', role: 'Fast Page Speed', icon: Zap },
  { name: 'TypeScript', role: 'Reliable & Secure', icon: Cpu },
  { name: 'Node.js', role: 'Custom Logic', icon: Server },
  { name: 'MongoDB', role: 'Cloud Data', icon: Database },
  { name: 'Cloud Deploy', role: 'Live Hosting', icon: Cloud },
];

const customPoints = [
  'Tailored dashboards, portals & workflows built around your business',
  'Fast performance, strong security & seamless third-party integrations',
  'Full ownership of your custom platform with dedicated support',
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
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            We work across multiple platforms and technologies — whether you need a fast-to-launch
            business website or a custom-built web application, we pick the right fit for your goals.
          </p>
        </div>

        {/* Two-Column Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT SIDE: CMS & Platform Websites */}
          <div className="bg-white rounded-3xl border border-[#CEBBD9]/70 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Illustration */}
            <div className="bg-[#EDEAF3]/60 border-b border-[#EDEAF3] p-3">
              <img
                src="/images/wordpress-dev.jpg"
                alt="CMS and Platform Website Development"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl border border-[#CEBBD9]/60 bg-white"
              />
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#EDEAF3] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
                    CMS, E-Commerce &amp; Hosting
                  </span>
                  <span className="text-xs font-semibold text-[#AC90C1]">Rapid Launch</span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900">
                  CMS &amp; Platform Websites
                </h3>

                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  High-converting business websites, portfolios, and online stores built across
                  leading CMS, e-commerce, and visual builder platforms — complete with reliable
                  hosting and domain management.
                </p>

                {/* Platforms & Hosting Stack Chips */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#AC90C1] mb-2.5">
                    Built Using Multiple Platforms Including
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {platformStack.map((tech) => {
                      const Icon = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EDEAF3]/60 border border-[#CEBBD9]/70"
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

                {/* What You Get */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    What You Get
                  </div>
                  <ul className="space-y-2">
                    {platformPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#4E2B7B] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EDEAF3]">
                <button
                  onClick={onOpenContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Discuss a Platform Website
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Custom Websites and Applications */}
          <div className="bg-white rounded-3xl border border-[#CEBBD9]/70 shadow-sm hover:shadow-xl hover:border-[#4E2B7B] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Illustration */}
            <div className="bg-[#EDEAF3]/60 border-b border-[#EDEAF3] p-3">
              <img
                src="/images/custom-dev.jpg"
                alt="Custom Coded Websites and Applications"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl border border-[#CEBBD9]/60 bg-white"
              />
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#EDEAF3] text-[#6D4A9E] text-xs font-bold uppercase tracking-wider">
                    Custom Coding &amp; Full-Stack
                  </span>
                  <span className="text-xs font-semibold text-[#AC90C1]">Built for Scale</span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900">
                  Custom Websites and Applications
                </h3>

                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  Bespoke, high-performance websites, portals, and web applications custom-coded
                  with multiple modern frontend, backend, and cloud technologies tailored to your
                  exact workflow.
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#AC90C1] mb-2.5">
                    Built Using Multiple Technologies Including
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {customStack.map((tech) => {
                      const Icon = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EDEAF3]/60 border border-[#CEBBD9]/70"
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

                {/* What You Get */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    What You Get
                  </div>
                  <ul className="space-y-2">
                    {customPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#6D4A9E] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EDEAF3]">
                <button
                  onClick={onOpenContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Discuss a Custom Application
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Helper Strip Below Cards */}
        <div className="mt-8 rounded-2xl bg-[#EDEAF3]/60 border border-[#CEBBD9]/70 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#CEBBD9]/70 text-[#4E2B7B] hidden sm:flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <p className="text-sm text-slate-700">
              <strong className="text-[#4E2B7B]">Not sure which approach fits your goals?</strong>{' '}
              Tell us your timeline and requirements — we’ll recommend the best setup.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="shrink-0 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B] transition-all cursor-pointer"
          >
            Get a Recommendation
          </button>
        </div>
      </div>
    </section>
  );
}
