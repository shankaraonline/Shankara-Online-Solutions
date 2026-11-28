import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Server,
  Zap,
  Palette,
  Cloud,
  Route,
} from 'lucide-react';

interface ZensosSectionProps {
  onOpenContact: () => void;
}

const techStack = [
  { name: 'React 19', role: 'Frontend UI', icon: Code2 },
  { name: 'TypeScript', role: 'Type-Safe Code', icon: Cpu },
  { name: 'Tailwind CSS', role: 'Styling System', icon: Palette },
  { name: 'Vite', role: 'Build Tool', icon: Zap },
  { name: 'Node.js', role: 'Runtime', icon: Server },
  { name: 'Express 5', role: 'Backend API', icon: Route },
  { name: 'MongoDB', role: 'Database', icon: Database },
  { name: 'Cloudflare R2', role: 'Media Storage', icon: Cloud },
];

const slides = [
  {
    src: '/images/Storefront.png',
    alt: 'Zensos Exclusive Storefront',
    title: 'Exclusive Storefront',
  },
  {
    src: '/images/Add Products & Product Catelog image.png',
    alt: 'Zensos Add Products & Product Catalog',
    title: 'Add Products & Product Catalog',
  },
  {
    src: '/images/Open Store image.png',
    alt: 'Zensos Open Store in Under 10 Minutes',
    title: 'Open Your Store',
  },
];

export default function ZensosSection({ onOpenContact }: ZensosSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="zensos"
      className="bg-[#EDEAF3]/55 py-12 sm:py-16 border-t border-b border-[#CEBBD9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            {/* Zensos Logo on Left */}
            <div>
              <img
                src="/images/zensos-logo.png"
                alt="Zensos"
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <p className="mt-2 text-sm font-bold tracking-wide text-[#FF6B1A]">
                Your Store. Your Link. Your Sales.
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Zensos is a free platform by Shankara Online for small sellers to create online
              stores in under 10 minutes, share public store links on WhatsApp, accept direct
              UPI payments, and manage orders — all in one place.
            </p>

            {/* Why Zensos Was Developed */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#CEBBD9]/70 shadow-xs space-y-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4E2B7B]">
                Why We Developed Zensos
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Small sellers often struggle with high marketplace commissions and complex setups.
                We built Zensos so anyone can register via{' '}
                <strong className="text-slate-800">Phone OTP</strong>, manage products with
                variants &amp; pricing, share a{' '}
                <strong className="text-slate-800">custom store link</strong>, accept{' '}
                <strong className="text-slate-800">UPI payments (QR &amp; deep-link)</strong>{' '}
                with screenshot verification, and track orders &amp; CSV sales reports with{' '}
                <strong className="text-slate-800">0% commission</strong>.
              </p>
            </div>

            {/* Technologies Used */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4E2B7B] mb-3">
                Technologies Used to Build Zensos
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {techStack.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="flex items-center gap-2 bg-white px-3 py-2.5 rounded-xl border border-[#CEBBD9]/70 shadow-2xs"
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

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#FF6B1A] hover:bg-[#e55a0e] shadow-md shadow-orange-500/20 transition-all cursor-pointer"
              >
                Launch Your Store
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Automatic Image Slider (No Box, No Bottom Buttons) */}
          <div className="lg:col-span-6 w-full">
            <div className="relative w-full overflow-hidden">
              <div
                className="flex items-center transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((slide) => (
                  <div key={slide.src} className="w-full min-w-full shrink-0">
                    <img
                      src={encodeURI(slide.src)}
                      alt={slide.alt}
                      className="w-full h-auto max-h-[460px] object-contain mx-auto block"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
