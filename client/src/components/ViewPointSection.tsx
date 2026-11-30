import {
  BarChart3,
  FileSpreadsheet,
  Layers,
  FileDown,
  RefreshCw,
  TrendingUp,
  FolderPlus,
  Share,
  ArrowRight,
} from 'lucide-react';

interface ViewPointSectionProps {
  onOpenContact: () => void;
}

const features = [
  {
    icon: FolderPlus,
    title: 'Add Project & Sheet Link',
    description:
      'Simply enter a project name and paste your Google Sheet link — no complex setup.',
  },
  {
    icon: RefreshCw,
    title: 'Direct Live Sheet Sync',
    description:
      'Any edit made in your Google Sheet updates your dashboard automatically in 1 click.',
  },
  {
    icon: BarChart3,
    title: 'Long Data Made Simple',
    description:
      'Highlights the top 4 most important numbers per channel for instant understanding.',
  },
  {
    icon: FileDown,
    title: '1-Click PDF Reports',
    description:
      'Download clean, client-ready PDF reports for meetings and monthly reviews.',
  },
];

const benefits = [
  {
    icon: FileSpreadsheet,
    title: 'Zero Manual Reporting',
    description: 'Stop copying numbers from spreadsheets into slides every week.',
  },
  {
    icon: Layers,
    title: 'Every Channel Together',
    description: 'Track Instagram, Facebook, YouTube, LinkedIn, WhatsApp & Website Audits.',
  },
  {
    icon: TrendingUp,
    title: 'Clear Lead Tracking',
    description: 'Spot lead trends and campaign performance in seconds instead of reading rows.',
  },
  {
    icon: Share,
    title: 'Add Custom Channels',
    description: 'Easily add new marketing verticals like SEO or OTT as your business grows.',
  },
];

export default function ViewPointSection({ onOpenContact }: ViewPointSectionProps) {
  return (
    <section id="viewpoint" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Why We Built It & Key Features */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <BarChart3 className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Lead &amp; Social Analytics Dashboard
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                View<span className="brand-gradient-text">Point</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                Turn Long Google Sheets Into Quick Visual Insights
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Connect a Google Sheet once and immediately see clear, easy-to-read lead and social
              media performance summaries — ready to present to clients or export as a PDF.
            </p>

            {/* 4 Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="bg-[#EDEAF3]/55 rounded-xl p-4 border border-[#CEBBD9]/70"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#CEBBD9]/70 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#4E2B7B]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{feat.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{feat.description}</p>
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

          {/* Right Side: How It Helps */}
          <div className="lg:col-span-6">
            <div className="bg-[#EDEAF3]/45 rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                  Key Features
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  From Raw Spreadsheets to Clear Decisions
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {benefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl p-4 border border-[#CEBBD9]/70 shadow-2xs space-y-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#EDEAF3] flex items-center justify-center">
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
        </div>
      </div>
    </section>
  );
}
