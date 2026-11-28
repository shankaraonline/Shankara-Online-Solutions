import { Mic, Users, Lightbulb, Trophy, Play, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

interface ConnectInsideOutSectionProps {
  onOpenContact: () => void;
}

const pillars = [
  {
    icon: Mic,
    title: 'Curated Conversations',
    iconColor: 'text-fuchsia-600',
  },
  {
    icon: Users,
    label: 'Personal Branding',
    title: 'Personal Branding',
    iconColor: 'text-rose-600',
  },
  {
    icon: Lightbulb,
    title: 'Authentic Storytelling',
    iconColor: 'text-amber-500',
  },
  {
    icon: Trophy,
    title: 'Conscious Leadership',
    iconColor: 'text-emerald-600',
  },
];

export default function ConnectInsideOutSection({ onOpenContact }: ConnectInsideOutSectionProps) {
  return (
    <section id="connect-inside-out" className="connect-bg py-12 sm:py-16 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side */}
          <div className="lg:col-span-6 space-y-6">
            {/* Media Vertical Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-purple-200 text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              Media Vertical
            </div>

            {/* Connect Inside Out Logo Box */}
            <div className="block">
              <div className="inline-block bg-white rounded-md px-3.5 py-2 shadow-lg">
                <div className="text-[22px] font-black tracking-tight leading-none text-[#4E2B7B]">
                  CONNECT
                </div>
                <div className="mt-1 flex items-center gap-1 text-[16px] font-extrabold tracking-tight leading-none bg-[#4E2B7B] text-white px-1.5 py-0.5 rounded-xs">
                  <span>INSIDE</span>
                  <Mic className="w-3.5 h-3.5 inline-block text-[#EDEAF3]" />
                  <span>OUT</span>
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] text-white">
              A Digital Talk Show Exploring The{' '}
              <span className="text-[#AC90C1]">Human Journey</span> &amp; Professional Impact
            </h2>

            <p className="text-base sm:text-lg text-purple-100/80 leading-relaxed max-w-xl">
              Connect Inside Out brings you inside the minds of visionary leaders, creators, and
              innovators. We uncover the introspective journeys behind outward breakthroughs to
              inspire purposeful modern leadership.
            </p>

            {/* Buttons matching reference image */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E5392A] hover:bg-[#d32f20] text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg shadow-red-600/25 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch On YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all cursor-pointer"
              >
                Be A Guest
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side: 4 Stacked Cards */}
          <div className="lg:col-span-6 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-center gap-5 px-6 py-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 backdrop-blur-xs transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-md">
                    <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
                  </div>
                  <span className="text-lg font-bold text-white tracking-tight">
                    {pillar.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
