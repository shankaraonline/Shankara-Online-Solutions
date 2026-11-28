import {
  LayoutGrid,
  FolderKanban,
  Film,
  Globe,
  Code2,
  Server,
  Database,
  GitBranch,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface WorkFrameSectionProps {
  onOpenContact: () => void;
}

const modules = [
  {
    icon: LayoutGrid,
    title: 'Admin Panel',
    description: 'Assign media items into project categories, reorder items & manage assets.',
  },
  {
    icon: FolderKanban,
    title: 'Category Prioritization',
    description: 'Drag-and-drop category ordering to highlight high-priority client projects.',
  },
  {
    icon: Film,
    title: 'Trending Media Ordering',
    description: 'Drag-and-drop sorting for Instagram Reels and YouTube Shorts.',
  },
  {
    icon: Globe,
    title: 'Website & Behance Portal',
    description: 'Priority-based website showcase with direct Behance portfolio integration.',
  },
];

const architecture = [
  {
    icon: Code2,
    layer: 'Client (Frontend)',
    tech: 'React',
    deploy: 'Vercel',
  },
  {
    icon: Server,
    layer: 'Server (Backend)',
    tech: 'Node.js & Express',
    deploy: 'Vercel',
  },
  {
    icon: Database,
    layer: 'Cloud Database',
    tech: 'MongoDB Atlas',
    deploy: 'Atlas Cloud',
  },
  {
    icon: GitBranch,
    layer: 'CI/CD & Branches',
    tech: 'GitHub Actions',
    deploy: 'GitHub',
  },
];

const highlights = [
  'Tabbed layout for Reels, Shorts, Websites & Behance',
  'Interactive Drag & Drop ordering for categories & media',
  'Unified monorepo with clean client/ & server/ separation',
];

export default function WorkFrameSection({ onOpenContact }: WorkFrameSectionProps) {
  return (
    <section
      id="workframe"
      className="bg-[#EDEAF3]/55 py-12 sm:py-16 border-b border-[#CEBBD9]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Architecture & Deployment Pipeline */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                  Architecture &amp; Deployment Pipeline
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Unified Monorepo &amp; CI/CD Showcase
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {architecture.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.layer}
                      className="bg-[#EDEAF3]/45 rounded-2xl p-4 border border-[#CEBBD9]/70"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-9 h-9 rounded-xl bg-white border border-[#CEBBD9]/70 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#4E2B7B]" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[#4E2B7B] text-[11px] font-bold border border-[#CEBBD9]/60">
                          {item.deploy}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">{item.tech}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.layer}</div>
                    </div>
                  );
                })}
              </div>

              {/* Core Highlights */}
              <div className="bg-[#EDEAF3]/45 rounded-2xl p-5 border border-[#CEBBD9]/70 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#4E2B7B]">
                  Core Highlights
                </div>
                <ul className="space-y-1.5">
                  {highlights.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6D4A9E] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Overview & Key Modules */}
          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Full-Stack Showcase Platform • Production
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Work<span className="brand-gradient-text">Frame</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                Dynamic Multi-Media Portfolio &amp; Creative Showcase Platform
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Built for Shankara Online Solutions to display company creative work in an intuitive
              tabbed experience — featuring drag-and-drop prioritization for Instagram Reels,
              YouTube Shorts, Websites, and direct Behance integration.
            </p>

            {/* 4 Key Modules */}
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
