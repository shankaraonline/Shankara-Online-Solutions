import {
  LayoutGrid,
  FolderKanban,
  Film,
  Globe,
  Move,
  Share2,
  FolderCheck,
  Eye,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface WorkFrameSectionProps {
  onOpenContact: () => void;
}

const modules = [
  {
    icon: LayoutGrid,
    title: 'Simple Admin Control',
    description: 'Easily add new videos or websites, organize them by project, and update anytime.',
  },
  {
    icon: FolderKanban,
    title: 'Highlight Key Projects',
    description: 'Move your most important client categories to the top with simple drag-and-drop.',
  },
  {
    icon: Film,
    title: 'Trending Reels & Shorts',
    description: 'Arrange Instagram Reels and YouTube Shorts in the exact order you want clients to see.',
  },
  {
    icon: Globe,
    title: 'Websites & Behance',
    description: 'Showcase your best websites alongside direct links to your Behance portfolio.',
  },
];

const benefits = [
  {
    icon: Eye,
    title: 'Clean Tabbed View',
    description: 'Clients can browse Reels, Shorts, Websites, and Behance in one neat place.',
  },
  {
    icon: Move,
    title: 'Drag & Drop Ordering',
    description: 'Change what appears first in seconds — no technical help required.',
  },
  {
    icon: FolderCheck,
    title: 'Project-Wise Grouping',
    description: 'Keep every client’s creative deliverables grouped cleanly under their brand.',
  },
  {
    icon: Share2,
    title: 'One Link for Pitches',
    description: 'Share a single organized portfolio link instead of sending dozens of files.',
  },
];

export default function WorkFrameSection({ onOpenContact }: WorkFrameSectionProps) {
  return (
    <section
      id="workframe"
      className="bg-[#EDEAF3]/55 py-12 sm:py-16 border-b border-[#CEBBD9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: How It Helps */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 shadow-xs space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                  Key Features
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Present Your Creative Work Like a Pro
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {benefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-[#EDEAF3]/45 rounded-2xl p-4 border border-[#CEBBD9]/70 space-y-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#CEBBD9]/70 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#4E2B7B]" />
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">{item.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Why We Built It & Key Features */}
          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Creative Showcase Platform
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Work<span className="brand-gradient-text">Frame</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                All-in-One Portfolio for Reels, Shorts, Websites &amp; Designs
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A clean, easy-to-browse creative showcase where all your Instagram Reels, YouTube
              Shorts, websites, and design work live in one place with your best projects on top.
            </p>

            {/* 4 Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="bg-white rounded-xl p-4 border border-[#CEBBD9]/70 shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-[#EDEAF3] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#4E2B7B]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{mod.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{mod.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 transition-all cursor-pointer"
              >
                Explore Creative Showcase
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
