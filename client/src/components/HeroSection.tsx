import { ArrowRight, Layers, ShoppingBag, Code2, Workflow, BarChart3 } from 'lucide-react';
import HeroThreeBackground from './HeroThreeBackground';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const ecosystems = [
  {
    icon: ShoppingBag,
    title: 'Zensos E-Commerce',
    subtitle: 'Online Store Builder',
    description:
      'Helps small sellers launch an online store in 10 minutes, share on WhatsApp & accept Razorpay with 0% commission.',
    href: '#zensos',
  },
  {
    icon: Code2,
    title: 'Web Engineering',
    subtitle: 'Websites & Custom Apps',
    description:
      'CMS & e-commerce websites across multiple platforms, plus custom-coded web applications built to scale.',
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
      className="relative overflow-hidden min-h-[calc(100vh-6rem)] flex flex-col justify-center py-8 sm:py-10 bg-gradient-to-br from-[#1B0742] via-[#2A0E5C] to-[#13042E] text-white"
    >
      {/* Three.js Dotted Particle Wave Surface */}
      <HeroThreeBackground />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Centered Hero Copy */}
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.15]">
            We Create <span className="text-[#AC90C1]">Infinite</span>
            <br className="hidden sm:inline" />{' '}
            <span className="text-[#AC90C1]">Possibilities</span> To Grow!
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#EDEAF3]/85 leading-relaxed max-w-2xl mx-auto">
            At Shankara Online Solutions, we craft modern websites, full-stack web applications,
            and proprietary digital products like <strong className="text-white">Zensos</strong>,{' '}
            <strong className="text-white">Task Flow</strong>,{' '}
            <strong className="text-white">WorkFrame</strong>, and{' '}
            <strong className="text-white">ViewPoint</strong> — empowering businesses to launch
            faster and scale effortlessly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#web-development"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#4E2B7B] bg-white shadow-lg shadow-black/20 hover:bg-[#EDEAF3] hover:-translate-y-0.5 transition-all"
            >
              Explore Our Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-white/10 border border-white/25 backdrop-blur-xs hover:bg-white/20 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#CEBBD9]" />
              Discuss Your Project
            </button>
          </div>
        </div>

        {/* 4-Card Ecosystem Showcase */}
        <div className="mt-9 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ecosystems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className="group relative bg-[#2C0E62]/70 backdrop-blur-md rounded-2xl p-5 border border-white/15 shadow-lg hover:bg-[#3A147D]/85 hover:border-[#AC90C1]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-[#EDEAF3] flex items-center justify-center group-hover:bg-white group-hover:text-[#4E2B7B] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#CEBBD9] bg-white/10 px-2.5 py-1 rounded-full">
                      {item.subtitle}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-white group-hover:text-[#EDEAF3] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#EDEAF3]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#CEBBD9] group-hover:text-white transition-colors">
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
