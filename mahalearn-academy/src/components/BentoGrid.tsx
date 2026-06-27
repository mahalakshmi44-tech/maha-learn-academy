import { UserCheck, Terminal, Clock, Briefcase, BookOpen, MessageSquare, Award, Globe, Users, Target, ShieldAlert, Sparkles } from 'lucide-react';

export default function BentoGrid() {
  const pillars = [
    {
      icon: UserCheck,
      title: 'Expert Trainers',
      subtitle: 'Learn from active senior architects of top tier-1 software tech brands.',
      size: 'col-span-1 md:col-span-2 row-span-1',
      bg: 'bg-gradient-to-br from-blue-50/50 to-indigo-50/20 border-blue-100/60',
      iconColor: 'text-blue-600 bg-blue-100',
    },
    {
      icon: Terminal,
      title: 'Practical Labs',
      subtitle: 'Build industrial scale servers and web clients in sandboxed cloud workspaces.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-slate-700 bg-slate-100',
    },
    {
      icon: Clock,
      title: 'Flexible Timing',
      subtitle: 'Hybrid modules, evening live lessons, and asynchronous recorded libraries.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-purple-600 bg-purple-100',
    },
    {
      icon: Briefcase,
      title: 'Job Placement Support',
      subtitle: 'Access our placement panel of over 200+ partner tech brands worldwide.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-emerald-600 bg-emerald-100',
    },
    {
      icon: BookOpen,
      title: 'Curated Content',
      subtitle: 'No filler syllabus. Every line matches immediate software job descriptors.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-amber-600 bg-amber-100',
    },
    {
      icon: MessageSquare,
      title: '1:1 Mentorship',
      subtitle: 'Weekly debug review calls with elite mentors to unblock tricky layout parameters.',
      size: 'col-span-1 md:col-span-2 row-span-1',
      bg: 'bg-gradient-to-br from-purple-50/50 to-fuchsia-50/20 border-purple-100/60',
      iconColor: 'text-purple-600 bg-purple-100',
    },
    {
      icon: Award,
      title: 'Certification Badge',
      subtitle: 'Secure digital credential badge verifiable on professional networks.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-rose-600 bg-rose-100',
    },
    {
      icon: Globe,
      title: 'Global Alumni Hub',
      subtitle: 'Network with over 5,000+ active programmers across major design sectors.',
      size: 'col-span-1 row-span-1',
      bg: 'bg-white border-slate-100',
      iconColor: 'text-sky-600 bg-sky-100',
    },
  ];

  return (
    <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-secondary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-secondary/10">
            Why MahaLearn?
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            The Pillars of Academic Excellence
          </h3>
          <p className="text-base text-slate-500">
            Engineered to transform coding novices into fluent developer professionals.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[180px]">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-300/60 transition-all duration-300 group ${item.size} ${item.bg}`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${item.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <Sparkles className="w-4 h-4 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="space-y-1.5 mt-auto">
                  <h4 className="font-extrabold text-base text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
