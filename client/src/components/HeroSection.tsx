import { ArrowRight, Layers } from 'lucide-react';
import HeroThreeBackground from './HeroThreeBackground';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="our-work"
      className="relative overflow-hidden min-h-[calc(100vh-6rem)] flex flex-col justify-center py-14 sm:py-20 bg-gradient-to-br from-[#1B0742] via-[#2A0E5C] to-[#13042E] text-white"
    >
      {/* Three.js Dotted Particle Wave Surface */}
      <HeroThreeBackground />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.15]">
          We Build <span className="text-[#AC90C1]">Tools That</span>
          <br className="hidden sm:inline" />{' '}
          Help You <span className="text-[#AC90C1]">Grow Online</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#EDEAF3]/85 leading-relaxed max-w-2xl mx-auto">
          At Shankara Online Solutions, we create reliable websites and digital platforms designed
          to simplify daily operations and help your business grow.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#what-we-build"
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
    </section>
  );
}
