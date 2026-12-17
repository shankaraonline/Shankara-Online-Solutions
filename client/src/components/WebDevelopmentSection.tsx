import { ArrowUpRight } from 'lucide-react';
import {
  SiWordpress,
  SiShopify,
  SiWix,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiThreedotjs,
  SiHostinger,
  SiCpanel,
  SiVercel,
  SiRailway,
  SiCloudflare,
} from 'react-icons/si';

interface WebDevelopmentSectionProps {
  onOpenContact: () => void;
}

const technologies = [
  { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
  { name: 'Shopify', icon: SiShopify, color: '#7AB55C' },
  { name: 'Wix', icon: SiWix, color: '#0C6EFC' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'Three.js', icon: SiThreedotjs, color: '#000000' },
  { name: 'Hostinger', icon: SiHostinger, color: '#673DE6' },
  { name: 'cPanel', icon: SiCpanel, color: '#FF6C2C' },
  { name: 'Vercel', icon: SiVercel, color: '#000000' },
  { name: 'Railway', icon: SiRailway, color: '#0B0D0E' },
  { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020' },
];

export default function WebDevelopmentSection({ onOpenContact }: WebDevelopmentSectionProps) {
  return (
    <section id="web-development" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Single-Column Info & Icon-Only One-Line Carousel */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider mb-3">
                Website Development
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Tailored <span className="brand-gradient-text">Web Solutions</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We work across multiple platforms and technologies,{' '}
              <strong className="font-bold text-slate-900">
                from fast-to-launch CMS and e-commerce websites to custom-coded web applications
              </strong>{' '}
              tailored around your business workflow, complete with reliable hosting and domain
              management.
            </p>

            {/* One-Line Icon-Only Carousel */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4E2B7B] mb-3">
                Platforms &amp; Technologies We Use
              </div>
              <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="animate-tech-marquee flex items-center gap-4">
                  {[...technologies, ...technologies].map((tech, idx) => {
                    const Icon = tech.icon;
                    return (
                      <div
                        key={`${tech.name}-${idx}`}
                        title={tech.name}
                        aria-label={tech.name}
                        className="w-12 h-12 rounded-2xl bg-white border border-[#CEBBD9]/80 shadow-2xs flex items-center justify-center shrink-0 hover:border-[#4E2B7B] hover:scale-105 transition-all"
                      >
                        <Icon className="w-6 h-6" style={{ color: tech.color }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Discuss Your Website
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side: Visual */}
          <div className="lg:col-span-6">
            <div className="bg-[#EDEAF3]/60 rounded-3xl p-3 border border-[#CEBBD9]/70 shadow-sm">
              <img
                src="/images/custom-dev.jpg"
                alt="Tailored Web Solutions — CMS Platforms and Custom Web Applications"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl border border-[#CEBBD9]/60 bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
