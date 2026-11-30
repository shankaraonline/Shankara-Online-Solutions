import { ArrowRight, Layers, ShoppingBag, Code2, Workflow, BarChart3 } from 'lucide-react';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const ecosystems = [
  {
    icon: ShoppingBag,
    title: 'Zensos E-Commerce',
    subtitle: 'Online Store Builder',
    description:
      'Helps small sellers launch an online store in 10 minutes, share on WhatsApp & accept UPI with 0% commission.',
    href: '#zensos',
  },
  {
    icon: Code2,
    title: 'Web Engineering',
    subtitle: 'Websites & Custom Apps',
    description:
      'Business websites on WordPress and custom web applications tailored to help your brand grow online.',
    href: '#web-development',
  },
  {
    icon: Workflow,
    title: 'Task Flow & WorkFrame',
    subtitle: 'Team & Showcase Tools',
    description:
      'Eliminate daily work follow-ups with monthly task planning and present all creative work in one place.',
    href: '#task-flow',
  },
  {
    icon: BarChart3,
    title: 'ViewPoint Analytics',
    subtitle: 'Insights Dashboard',
    description:
      'Connects directly to Google Sheets to turn long lead & social data into quick, easy-to-read visual reports.',
    href: '#viewpoint',
  },
];

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="our-work"
      className="relative overflow-hidden bg-white min-h-[calc(100vh-6rem)] flex flex-col justify-center py-12 sm:py-16 border-b border-[#EDEAF3]"
    >
      {/* Subtle architectural dot-grid + soft lavender glows on white background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] bg-[radial-gradient(#CEBBD9_1.2px,transparent_1.2px)] [background-size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-6%] w-[520px] h-[520px] rounded-full bg-[#EDEAF3] blur-3xl opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-6%] w-[440px] h-[440px] rounded-full bg-[#CEBBD9]/45 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Centered Hero Copy */}
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Building Digital Products,
            <br className="hidden sm:inline" />{' '}
            <span className="brand-gradient-text lg:whitespace-nowrap">
              Custom Platforms &amp; Scalable Tools
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            At Shankara Online Solutions, we craft modern websites, full-stack web applications,
            and proprietary digital products like <strong className="text-[#4E2B7B]">Zensos</strong>,{' '}
            <strong className="text-[#4E2B7B]">Task Flow</strong>,{' '}
            <strong className="text-[#4E2B7B]">WorkFrame</strong>, and{' '}
            <strong className="text-[#4E2B7B]">ViewPoint</strong> — empowering businesses to launch
            faster and scale effortlessly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#web-development"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white brand-gradient-bg shadow-lg shadow-[#4E2B7B]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              Explore Our Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B] hover:bg-[#EDEAF3]/60 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#6D4A9E]" />
              Discuss Your Project
            </button>
          </div>
        </div>

        {/* 4-Card Ecosystem Showcase */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ecosystems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className="group relative bg-white/95 backdrop-blur-xs rounded-2xl p-6 border border-[#CEBBD9]/75 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Accent Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#4E2B7B] via-[#6D4A9E] to-[#AC90C1] opacity-75 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] flex items-center justify-center group-hover:bg-[#4E2B7B] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D4A9E] bg-[#EDEAF3]/80 px-2.5 py-1 rounded-full">
                      {item.subtitle}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-[#4E2B7B] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4E2B7B]">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
