import {
  ShieldCheck,
  Users,
  CheckSquare,
  Briefcase,
  Code2,
  Server,
  Database,
  Globe,
  ArrowRight,
  CalendarClock,
} from 'lucide-react';

interface TaskFlowSectionProps {
  onOpenContact: () => void;
}

const roles = [
  {
    icon: ShieldCheck,
    title: 'Superadmin',
    description: 'Master control over tasks, projects, services, admins & global settings.',
  },
  {
    icon: Users,
    title: 'Admin',
    description: 'Assigns incoming tasks, onboards employees & monitors workload.',
  },
  {
    icon: CheckSquare,
    title: 'Employee',
    description: 'Daily & monthly execution dashboard with frictionless status tracking.',
  },
  {
    icon: Briefcase,
    title: 'Client Portal',
    description: 'Creates task requests with delivery dates & tracks progress transparently.',
  },
];

const architecture = [
  {
    icon: Code2,
    layer: 'Frontend (SPA)',
    tech: 'React',
    deploy: 'Bluehost',
  },
  {
    icon: Server,
    layer: 'Backend & REST APIs',
    tech: 'Node.js & Express.js',
    deploy: 'Render',
  },
  {
    icon: Database,
    layer: 'Cloud Database',
    tech: 'MongoDB Atlas',
    deploy: 'Atlas Cloud',
  },
  {
    icon: Globe,
    layer: 'Access Control',
    tech: '4-Tier RBAC',
    deploy: 'Production',
  },
];

const highlights = [
  'Monthly work scheduling with daily breakdown',
  'Client task portal with custom delivery date picker',
  'Automated delegation eliminating recurring follow-ups',
];

export default function TaskFlowSection({ onOpenContact }: TaskFlowSectionProps) {
  return (
    <section id="task-flow" className="bg-white py-12 sm:py-16 border-b border-[#EDEAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Overview & 4-Tier Roles */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDEAF3] border border-[#CEBBD9] text-[#4E2B7B] text-xs font-bold uppercase tracking-wider">
              <CalendarClock className="w-3.5 h-3.5 text-[#6D4A9E]" />
              Full-Stack Web App • Production
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Task <span className="brand-gradient-text">Flow</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6D4A9E]">
                Internal Workflow &amp; Monthly Work Scheduling System
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Built for Shankara Online Solutions to eliminate daily follow-ups and automate
              project task delegation — combining a monthly work scheduler, daily task tracking,
              client-initiated task requests, and 4-tier role-based access control.
            </p>

            {/* 4-Tier RBAC Modules */}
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

          {/* Right Side: Architecture & Deployment Pipeline */}
          <div className="lg:col-span-6">
            <div className="bg-[#EDEAF3]/45 rounded-3xl p-6 sm:p-8 border border-[#CEBBD9]/80 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D4A9E]">
                  Architecture &amp; Deployment Pipeline
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Cloud-Deployed Full-Stack System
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
                    <li key={pt} className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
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
