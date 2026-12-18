import {
  ArrowRight,
  ExternalLink,
  CalendarClock,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react';

interface ToolsPreviewSectionProps {
  onOpenToolsPage: (toolId?: string) => void;
}

const CONTACT_URL = 'https://shankaraonline.com/contact/';

const previewTools = [
  {
    id: 'task-flow',
    badge: 'Team & Client Workflow Tool',
    name: 'Task Flow',
    tagline: 'Monthly Work Scheduling & Daily Task Tracker',
    summary:
      'One organized system where teams and clients schedule monthly work, assign daily tasks, and track completion without constant follow-up calls.',
    icon: CalendarClock,
    previewTitle: 'Monthly & Daily Planner',
    previewItems: [
      'Superadmin, Admin, Employee & Client Views',
      'Monthly Work Schedule & Daily Breakdown',
      'Client Task Requests with Delivery Dates',
    ],
  },
  {
    id: 'workframe',
    badge: 'Creative Showcase Platform',
    name: 'WorkFrame',
    tagline: 'All-in-One Portfolio for Reels, Shorts, Websites & Designs',
    summary:
      'A clean, easy-to-browse creative showcase where all your Instagram Reels, YouTube Shorts, websites, and design work live in one place with your best projects on top.',
    icon: Sparkles,
    previewTitle: 'Interactive Portfolio Showcase',
    previewItems: [
      'Tabbed View for Reels, Shorts, Websites & Behance',
      'Drag & Drop Project & Media Prioritization',
      'One Organized Link for Client Pitches',
    ],
    externalUrl: 'https://workframe-shankaraonline.vercel.app/',
  },
  {
    id: 'viewpoint',
    badge: 'Lead & Social Analytics Dashboard',
    name: 'ViewPoint',
    tagline: 'Turn Long Google Sheets Into Quick Visual Insights',
    summary:
      'Connect a Google Sheet once and immediately see clear, easy-to-read lead and social media performance summaries — ready to present to clients or export as a PDF.',
    icon: BarChart3,
    previewTitle: 'Live Google Sheet Insights',
    previewItems: [
      '1-Click Live Google Sheet Sync',
      'Instagram, Facebook, YouTube, LinkedIn & WhatsApp',
      'Top 4 KPIs per Channel & 1-Click PDF Reports',
    ],
  },
  {
    id: 'shankara-om',
    badge: 'Business Operations & Finance Suite',
    name: 'ShankaraOM',
    tagline: 'Automated Invoicing, Quotations, Payrolls & Profitability',
    summary:
      'A comprehensive tool for entrepreneurs and small businesses to automate generating invoices, draft quotations, track client closure, manage payrolls, income and expenses, subscriptions, compliance, client profitability, reports and analytics.',
    icon: FileSpreadsheet,
    previewTitle: 'All-in-One Business Management',
    previewItems: [
      'Automated Invoices, Quotations & Client Closure',
      'Payrolls, Income & Expenses + Subscriptions Tracker',
      'Compliance, Client Profitability & Analytics Reports',
    ],
  },
];

export default function ToolsPreviewSection({ onOpenToolsPage }: ToolsPreviewSectionProps) {
  return (
    <div id="our-tools">
      {previewTools.map((tool, index) => {
        const isReversed = index % 2 === 1;
        const Icon = tool.icon;

        return (
          <section
            key={tool.id}
            id={tool.id}
            className={`py-12 sm:py-16 border-b border-[#EDEAF3] ${
              isReversed ? 'bg-[#EDEAF3]/45' : 'bg-white'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Info Column (Short Intro + Know More & Contact Us Buttons) */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
                    <Icon className="w-3.5 h-3.5 text-[#6D4A9E]" />
                    {tool.badge}
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                      {tool.name}
                    </h2>
                    <p className="mt-1 text-sm font-bold text-[#6D4A9E]">{tool.tagline}</p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {tool.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenToolsPage(tool.id)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      Know More
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {tool.externalUrl && (
                      <a
                        href={tool.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B] transition-all"
                      >
                        View Live Showcase
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}

                    <a
                      href={CONTACT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B] transition-all"
                    >
                      Contact Us
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Opposite Side: Clean Visual Preview */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div
                    onClick={() => onOpenToolsPage(tool.id)}
                    className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EDEAF3]">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#EDEAF3] text-[#4E2B7B] flex items-center justify-center group-hover:bg-[#4E2B7B] group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                            {tool.name}
                          </div>
                          <h3 className="text-lg font-extrabold text-slate-900">
                            {tool.previewTitle}
                          </h3>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#6D4A9E] group-hover:translate-x-1 transition-transform" />
                    </div>

                    <ul className="space-y-3">
                      {tool.previewItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 bg-[#EDEAF3]/50 px-4 py-3 rounded-xl border border-[#CEBBD9]/60 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#4E2B7B] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
