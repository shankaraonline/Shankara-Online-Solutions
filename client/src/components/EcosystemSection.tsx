import {
  ArrowRight,
  Workflow,
  LayoutGrid,
  BarChart3,
  FileSpreadsheet,
} from 'lucide-react';

interface EcosystemSectionProps {
  onOpenToolsPage: (toolId?: string) => void;
}

const ecosystems = [
  {
    iconSrc: '/images/favico.png',
    title: 'ZENSOS',
    subtitle: 'E-Commerce',
    description:
      'Helps small sellers launch an online store in 10 minutes, share on WhatsApp & accept Razorpay with 0% commission.',
    toolId: 'zensos',
  },
  {
    icon: Workflow,
    title: 'Task Flow',
    subtitle: 'Work Planner',
    description:
      'Eliminate daily follow-up calls with monthly work scheduling, daily task tracking, and client portals.',
    toolId: 'task-flow',
  },
  {
    icon: LayoutGrid,
    title: 'WorkFrame',
    subtitle: 'Portfolio Builder',
    description:
      'Present Instagram Reels, YouTube Shorts, websites & designs in one organized, drag-and-drop portfolio.',
    toolId: 'workframe',
  },
  {
    icon: BarChart3,
    title: 'ViewPoint',
    subtitle: 'Analytics Dashboard',
    description:
      'Connects directly to Google Sheets to turn long lead & social data into quick, easy-to-read visual reports.',
    toolId: 'viewpoint',
  },
  {
    icon: FileSpreadsheet,
    title: 'ShankaraOM',
    subtitle: 'Business & Finance Suite',
    description:
      'Automate invoices, quotations, client closure, payrolls, income & expenses, subscriptions, compliance, and profitability reports.',
    toolId: 'shankara-om',
  },
];

export default function EcosystemSection({ onOpenToolsPage }: EcosystemSectionProps) {
  return (
    <section id="what-we-build" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider mb-3">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Our Platforms &amp; <span className="brand-gradient-text">Digital Solutions</span>
          </h2>
        </div>

        {/* Centered 3 + 2 Product Cards */}
        <div className="flex flex-wrap justify-center gap-5">
          {ecosystems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onOpenToolsPage(item.toolId)}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] group relative bg-white rounded-2xl p-6 border border-[#CEBBD9]/75 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden text-left cursor-pointer"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#4E2B7B] via-[#6D4A9E] to-[#AC90C1] opacity-75 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] flex items-center justify-center group-hover:bg-[#4E2B7B] group-hover:text-white transition-colors">
                      {item.iconSrc ? (
                        <img
                          src={item.iconSrc}
                          alt={item.title}
                          className="w-9 h-9 object-contain"
                        />
                      ) : (
                        Icon && <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D4A9E] bg-[#EDEAF3]/80 px-2.5 py-1 rounded-full">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#4E2B7B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4E2B7B]">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
