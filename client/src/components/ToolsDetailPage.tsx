import { useEffect } from 'react';
import ZensosSection from './ZensosSection';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  Users,
  CheckSquare,
  Briefcase,
  CalendarClock,
  BellOff,
  CalendarCheck,
  ListChecks,
  LayoutGrid,
  FolderKanban,
  Film,
  Globe,
  Move,
  Share2,
  FolderCheck,
  Eye,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Layers,
  FileDown,
  RefreshCw,
  TrendingUp,
  FolderPlus,
  Share,
  Receipt,
  FileText,
  Wallet,
  CreditCard,
  ShieldAlert,
  PieChart,
  LineChart,
  CheckCircle2,
} from 'lucide-react';

interface ToolsDetailPageProps {
  activeToolId?: string;
  onBackHome: () => void;
}

const CONTACT_URL = 'https://shankaraonline.com/contact/';

const toolDetails = [
  {
    id: 'task-flow',
    badge: 'Team & Client Workflow Tool',
    name: 'Task Flow',
    tagline: 'Monthly Work Scheduling & Daily Task Tracker',
    description:
      'One organized system where teams and clients schedule monthly work, assign daily tasks, and track completion without constant follow-up calls.',
    icon: CalendarClock,
    leftCards: [
      {
        icon: ShieldCheck,
        title: 'Superadmin',
        description:
          'Full control over all projects, services, team members, and company settings.',
      },
      {
        icon: Users,
        title: 'Admin',
        description: 'Assigns incoming tasks to the right team members and tracks daily workload.',
      },
      {
        icon: CheckSquare,
        title: 'Employee',
        description:
          'Clear daily & monthly to-do list to finish work and update status in one click.',
      },
      {
        icon: Briefcase,
        title: 'Client Portal',
        description: 'Clients submit new requests with target dates and see live work progress.',
      },
    ],
    rightHeading: 'Organized Work, Zero Daily Friction',
    rightCards: [
      {
        icon: CalendarClock,
        title: 'Monthly & Daily Planner',
        description: 'Plan the entire month in advance and break work down day by day.',
      },
      {
        icon: BellOff,
        title: 'No More Follow-Up Calls',
        description: 'Everyone sees what is due today without endless reminder messages.',
      },
      {
        icon: CalendarCheck,
        title: 'Client Delivery Dates',
        description: 'Clients pick their required delivery dates directly when creating a task.',
      },
      {
        icon: ListChecks,
        title: 'Transparent Progress',
        description: 'Managers and clients always know which tasks are pending, active, or done.',
      },
    ],
  },
  {
    id: 'workframe',
    badge: 'Creative Showcase Platform',
    name: 'WorkFrame',
    tagline: 'All-in-One Portfolio for Reels, Shorts, Websites & Designs',
    description:
      'A clean, easy-to-browse creative showcase where all your Instagram Reels, YouTube Shorts, websites, and design work live in one place with your best projects on top.',
    icon: Sparkles,
    leftCards: [
      {
        icon: LayoutGrid,
        title: 'Simple Admin Control',
        description:
          'Easily add new videos or websites, organize them by project, and update anytime.',
      },
      {
        icon: FolderKanban,
        title: 'Highlight Key Projects',
        description:
          'Move your most important client categories to the top with simple drag-and-drop.',
      },
      {
        icon: Film,
        title: 'Trending Reels & Shorts',
        description:
          'Arrange Instagram Reels and YouTube Shorts in the exact order you want clients to see.',
      },
      {
        icon: Globe,
        title: 'Websites & Behance',
        description:
          'Showcase your best websites alongside direct links to your Behance portfolio.',
      },
    ],
    rightHeading: 'Present Your Creative Work Like a Pro',
    rightCards: [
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
    ],
    externalUrl: 'https://workframe-shankaraonline.vercel.app/',
    externalLabel: 'View Live Showcase',
  },
  {
    id: 'viewpoint',
    badge: 'Lead & Social Analytics Dashboard',
    name: 'ViewPoint',
    tagline: 'Turn Long Google Sheets Into Quick Visual Insights',
    description:
      'Connect a Google Sheet once and immediately see clear, easy-to-read lead and social media performance summaries — ready to present to clients or export as a PDF.',
    icon: BarChart3,
    leftCards: [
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
        description: 'Download clean, client-ready PDF reports for meetings and monthly reviews.',
      },
    ],
    rightHeading: 'From Raw Spreadsheets to Clear Decisions',
    rightCards: [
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
        description:
          'Spot lead trends and campaign performance in seconds instead of reading rows.',
      },
      {
        icon: Share,
        title: 'Add Custom Channels',
        description: 'Easily add new marketing verticals like SEO or OTT as your business grows.',
      },
    ],
  },
  {
    id: 'shankara-om',
    badge: 'Business Operations & Finance Suite',
    name: 'ShankaraOM',
    tagline: 'Automated Invoicing, Quotations, Payrolls & Profitability',
    description:
      'A comprehensive tool for entrepreneurs and small businesses to automate generating invoices, draft quotations, track client closure, manage payrolls, income and expenses, subscriptions and compliance, client profitability, reports and analytics.',
    icon: FileSpreadsheet,
    leftCards: [
      {
        icon: Receipt,
        title: 'Automated Invoices & Quotations',
        description:
          'Generate professional invoices and draft client quotations quickly without manual doc templates.',
      },
      {
        icon: CheckCircle2,
        title: 'Client Closure Tracking',
        description:
          'Track client deals from quotation to closure and keep your operations team aligned.',
      },
      {
        icon: Wallet,
        title: 'Payrolls, Income & Expenses',
        description:
          'Manage team payrolls alongside daily business income and expenses in one place.',
      },
      {
        icon: CreditCard,
        title: 'Subscriptions & Compliance',
        description:
          'Never miss a renewal or filing with a built-in subscriptions and compliance tracker.',
      },
    ],
    rightHeading: 'Complete Financial & Operational Clarity',
    rightCards: [
      {
        icon: PieChart,
        title: 'Client Profitability',
        description: 'See exact margins and profitability per client at a glance.',
      },
      {
        icon: LineChart,
        title: 'Reports & Analytics',
        description: 'Instant financial and operational reports for smarter business decisions.',
      },
      {
        icon: FileText,
        title: 'No Scattered Doc Copies',
        description: 'Eliminates manual file structuring and saving multiple document versions.',
      },
      {
        icon: ShieldAlert,
        title: 'Built for Small Businesses',
        description: 'Everything entrepreneurs need to run operations and finances under one roof.',
      },
    ],
  },
];

export default function ToolsDetailPage({
  activeToolId,
  onBackHome,
}: ToolsDetailPageProps) {
  useEffect(() => {
    if (activeToolId) {
      const el = document.getElementById(activeToolId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeToolId]);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#1B0742] via-[#2A0E5C] to-[#13042E] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Built-In-House <span className="text-[#AC90C1]">Business Tools</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#EDEAF3]/85 max-w-2xl leading-relaxed">
            Explore full details of ZENSOS, Task Flow, WorkFrame, ViewPoint, and ShankaraOM.
          </p>
        </div>
      </section>

      {/* First Section on Internal Tools Page: ZENSOS */}
      <ZensosSection />

      {/* Alternating Left Info / Right Features -> Opposite */}
      {toolDetails.map((tool, index) => {
        const isReversed = index % 2 === 1;
        const Icon = tool.icon;

        return (
          <section
            key={tool.id}
            id={tool.id}
            className={`py-14 sm:py-16 border-b border-[#EDEAF3] ${
              isReversed ? 'bg-[#EDEAF3]/45' : 'bg-white'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Main Info & 4 Module Cards */}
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

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {tool.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {tool.leftCards.map((card) => {
                      const CardIcon = card.icon;
                      return (
                        <div
                          key={card.title}
                          className="bg-white rounded-xl p-4 border border-[#CEBBD9]/70 shadow-2xs"
                        >
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <div className="w-8 h-8 rounded-lg bg-[#EDEAF3] flex items-center justify-center shrink-0">
                              <CardIcon className="w-4 h-4 text-[#4E2B7B]" />
                            </div>
                            <h3 className="text-sm font-extrabold text-slate-900">{card.title}</h3>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    {tool.externalUrl && (
                      <a
                        href={tool.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 transition-all"
                      >
                        {tool.externalLabel}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={CONTACT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                        tool.externalUrl
                          ? 'text-[#4E2B7B] bg-white border border-[#CEBBD9] hover:border-[#4E2B7B]'
                          : 'text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95'
                      }`}
                    >
                      Contact Us
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Opposite Side: Key Features Box */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 shadow-xs space-y-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                        Key Features
                      </span>
                      <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                        {tool.rightHeading}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {tool.rightCards.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <div
                            key={item.title}
                            className="bg-[#EDEAF3]/45 rounded-2xl p-4 border border-[#CEBBD9]/70 space-y-2"
                          >
                            <div className="w-9 h-9 rounded-xl bg-white border border-[#CEBBD9]/70 flex items-center justify-center">
                              <ItemIcon className="w-4 h-4 text-[#4E2B7B]" />
                            </div>
                            <div className="text-sm font-extrabold text-slate-900">
                              {item.title}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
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
      })}
    </div>
  );
}
