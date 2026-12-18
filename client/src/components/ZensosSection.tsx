import { useState, useEffect } from 'react';
import {
  ExternalLink,
  PhoneCall,
  Package,
  Link2,
  QrCode,
  ClipboardList,
  SlidersHorizontal,
} from 'lucide-react';

const features = [
  {
    icon: PhoneCall,
    title: 'Phone OTP Login',
    description: 'Create and open your store in minutes using just your mobile number.',
  },
  {
    icon: Package,
    title: 'Product & Variant Catalog',
    description: 'Add photos, sizes, categories, MRP, and selling prices effortlessly.',
  },
  {
    icon: Link2,
    title: 'Your Own Store Link',
    description: 'Get a clean link (/store/my-shop) ready to share on WhatsApp.',
  },
  {
    icon: QrCode,
    title: 'Direct Payments (T+2 Days)',
    description:
      'Built-in Razorpay checkout settles directly to your bank account in 2 days — no screenshot verification needed.',
  },
  {
    icon: ClipboardList,
    title: 'Order & Sales Tracking',
    description: 'Manage customer orders, update status, and export CSV sales reports.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom Store Branding',
    description: 'Add your own banners, social links, and delivery charges anytime.',
  },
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

export default function ZensosSection() {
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
          <div className="lg:col-span-6 space-y-5">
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

            {/* Short Intro */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              A free plug-and-play online store builder where local sellers can launch their own
              shop in under 10 minutes, share links on WhatsApp, and receive direct Razorpay
              payments with zero commission.
            </p>

            {/* Key Features Grid */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4E2B7B] mb-3">
                Key Features
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#CEBBD9]/70 shadow-2xs"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#EDEAF3] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#4E2B7B]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900">{feat.title}</div>
                        <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="https://zensos.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#FF6B1A] hover:bg-[#e55a0e] shadow-md shadow-orange-500/20 transition-all"
              >
                Visit Zensos Website
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://shankaraonline.com/contact/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B] transition-all"
              >
                Contact Us
                <ExternalLink className="w-4 h-4" />
              </a>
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
