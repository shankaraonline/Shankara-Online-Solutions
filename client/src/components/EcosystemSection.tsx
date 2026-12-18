import {
  ArrowRight,
  ShoppingBag,
  Code2,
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
    icon: ShoppingBag,
    title: 'Zensos E-Commerce',
    subtitle: 'Online Store Builder',
    description:
      'Helps small sellers launch an online store in 10 minutes, share on WhatsApp & accept Razorpay with 0% commission.',
    href: 'https://zensos.in/',
    external: true,
  },
  {
    icon: Code2,
    title: 'Website Developments & Custom Tools',
    subtitle: 'Websites & Custom Apps',
    description:
      'CMS & e-commerce websites across multiple platforms, plus custom-coded web applications built to scale.',
    href: '#web-development',
    external: false,
  },
  {
    icon: Workflow,
    title: 'Task Flow',
    subtitle: 'Monthly Work Planner',
    description:
      'Eliminate daily follow-up calls with monthly work scheduling, daily task tracking, and client portals.',
    toolId: 'task-flow',
    external: false,
  },
  {
    icon: LayoutGrid,
    title: 'WorkFrame',
    subtitle: 'Creative Showcase',
    description:
      'Present Instagram Reels, YouTube Shorts, websites & designs in one organized, drag-and-drop portfolio.',
    toolId: 'workframe',
    external: false,
  },
  {
    icon: BarChart3,
    title: 'ViewPoint Analytics',
    subtitle: 'Insights Dashboard',
    description:
      'Connects directly to Google Sheets to turn long lead & social data into quick, easy-to-read visual reports.',
    toolId: 'viewpoint',
    external: false,
  },
  {
    icon: FileSpreadsheet,
    title: 'ShankaraOM',
    subtitle: 'Business & Finance Suite',
    description:
      'Automate invoices, quotations, client closure, payrolls, income & expenses, subscriptions, compliance, and profitability reports.',
    toolId: 'shankara-om',
    external: false,
  },
];

export default function EcosystemSection({ onOpenToolsPage }: EcosystemSectionProps) {
  return (
    <section id="what-we-build" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider mb-3">
            What We Build
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Our Platforms &amp; <span className="brand-gradient-text">Digital Solutions</span>
          </h2>
        </div>

        {/* 3-Column Grid (6 Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ecosystems.map((item) => {
            const Icon = item.icon;
            const cardClasses =
              'group relative bg-white rounded-2xl p-6 border border-[#CEBBD9]/75 shadow-sm hover:shadow-xl hover:border-[#6D4A9E] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden text-left cursor-pointer';

            const inner = (
              <>
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#4E2B7B] via-[#6D4A9E] to-[#AC90C1] opacity-75 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] flex items-center justify-center group-hover:bg-[#4E2B7B] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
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
                  {item.external ? 'Visit Website' : 'Explore'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </>
            );

            if (item.toolId) {
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onOpenToolsPage(item.toolId)}
                  className={cardClasses}
                >
                  {inner}
                </button>
              );
            }

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className={cardClasses}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
