import {
  ShieldCheck,
  Users,
  CheckSquare,
  Briefcase,
  CalendarClock,
  BellOff,
  CalendarCheck,
  ListChecks,
  ArrowRight,
} from 'lucide-react';

interface TaskFlowSectionProps {
  onOpenContact: () => void;
}

const roles = [
  {
    icon: ShieldCheck,
    title: 'Superadmin',
    description: 'Full control over all projects, services, team members, and company settings.',
  },
  {
    icon: Users,
    title: 'Admin',
    description: 'Assigns incoming tasks to the right team members and tracks daily workload.',
  },
  {
    icon: CheckSquare,
    title: 'Employee',
    description: 'Clear daily & monthly to-do list to finish work and update status in one click.',
  },
  {
    icon: Briefcase,
    title: 'Client Portal',
    description: 'Clients submit new requests with target dates and see live work progress.',
  },
];

const benefits = [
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
];

export default function TaskFlowSection({ onOpenContact }: TaskFlowSectionProps) {
  return (
    <section id="task-flow" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Why We Built It & Role Views */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <CalendarClock className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Team &amp; Client Workflow Tool
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Task <span className="brand-gradient-text">Flow</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                Monthly Work Scheduling &amp; Daily Task Tracker
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              One organized system where teams and clients schedule monthly work, assign daily
              tasks, and track completion without constant follow-up calls.
            </p>

            {/* Who Uses It */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <div
                    key={role.title}
                    className="bg-[#EDEAF3]/55 rounded-xl p-4 border border-[#CEBBD9]/70"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#CEBBD9]/70 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#4E2B7B]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{role.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{role.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white brand-gradient-bg shadow-md shadow-[#4E2B7B]/20 hover:opacity-95 transition-all cursor-pointer"
              >
                Request a Demo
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
                  Organized Work, Zero Daily Friction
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
