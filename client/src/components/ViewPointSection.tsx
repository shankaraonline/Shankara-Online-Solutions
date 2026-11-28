import {
  BarChart3,
  FileSpreadsheet,
  Layers,
  FileDown,
  Code2,
  Server,
  Database,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';

interface ViewPointSectionProps {
  onOpenContact: () => void;
}

const modules = [
  {
    icon: RefreshCw,
    title: '1-Click Google Sheet Sync',
    description:
      'Add a project name & Google Sheet link — any sheet changes sync directly in real time.',
  },
  {
    icon: BarChart3,
    title: 'Omnichannel KPI Overview',
    description:
      'Turns long spreadsheet data into top 4 impactful KPI cards per channel for quick insights.',
  },
  {
    icon: Layers,
    title: 'Lead & Multi-Tab Tracking',
    description:
      'Reads Instagram, Facebook, YouTube, LinkedIn, WhatsApp & Website Audits simultaneously.',
  },
  {
    icon: FileDown,
    title: 'One-Click PDF Export',
    description:
      'Export print-optimized client reports and add custom marketing verticals dynamically.',
  },
];

const architecture = [
  {
    icon: Code2,
    layer: 'Frontend Dashboard',
    tech: 'React 19 & Vite',
    deploy: 'Client SPA',
  },
  {
    icon: Server,
    layer: 'Backend API & Sync',
    tech: 'Node.js & Express',
    deploy: 'REST API',
  },
  {
    icon: FileSpreadsheet,
    layer: 'Live Data Source',
    tech: 'Google Sheets Sync',
    deploy: 'Zero OAuth',
  },
  {
    icon: Database,
    layer: 'Cloud Persistence',
    tech: 'MongoDB Atlas',
    deploy: 'Atlas Cloud',
  },
];

const highlights = [
  'Transforms long lead & analytics sheets into clear visual insights',
  'Per-project Google Sheet URL with instant live tab synchronization',
  'Automatic offline fallback & clean PDF client presentation reports',
];

export default function ViewPointSection({ onOpenContact }: ViewPointSectionProps) {
  return (
    <section id="viewpoint" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Overview & Key Capabilities */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <BarChart3 className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Analytics Dashboard • Production
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                View<span className="brand-gradient-text">Point</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                Social Analytics &amp; Omnichannel Performance Dashboard
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A full-stack client-presentation dashboard that connects directly with Google Sheets
              to track leads and turn long spreadsheet data into quick, visual insights across
              Instagram, Facebook, YouTube, LinkedIn, WhatsApp Marketing, and Website Audits.
            </p>

            {/* 4 Key Modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="bg-[#EDEAF3]/55 rounded-xl p-4 border border-[#CEBBD9]/70"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#CEBBD9]/70 flex items-center justify-center shrink-0">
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
                Explore ViewPoint
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side: Architecture & Live Sync Pipeline */}
          <div className="lg:col-span-6">
            <div className="bg-[#EDEAF3]/45 rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                  Architecture &amp; Sync Pipeline
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Live Google Sheet Sync &amp; Cloud Storage
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {architecture.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.layer}
                      className="bg-white rounded-2xl p-4 border border-[#CEBBD9]/70 shadow-2xs"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-9 h-9 rounded-xl bg-[#EDEAF3] flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#4E2B7B]" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EDEAF3] text-[#4E2B7B] text-[11px] font-bold">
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
              <div className="bg-white rounded-2xl p-5 border border-[#CEBBD9]/70 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#4E2B7B]">
                  Core Highlights
                </div>
                <ul className="space-y-1.5">
                  {highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6D4A9E] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
