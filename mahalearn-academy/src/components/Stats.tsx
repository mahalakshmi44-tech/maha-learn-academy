import React from 'react';
import { Users, Smile, Building2, Calendar } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: Users,
      value: 5000,
      suffix: '+',
      label: 'Students Trained',
    },
    {
      icon: Smile,
      value: 95,
      suffix: '%',
      label: 'Satisfaction Rate',
    },
    {
      icon: Building2,
      value: 200,
      suffix: '+',
      label: 'Hiring Partners',
    },
    {
      icon: Calendar,
      value: 12,
      suffix: '+',
      label: 'Years Excellence',
    },
  ];

  const [counts, setCounts] = React.useState(stats.map(() => 0));

  React.useEffect(() => {
    const duration = 1500; // ms
    const steps = 30;
    const stepTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounts(
        stats.map((stat) => {
          const target = stat.value;
          const current = Math.round((target / steps) * currentStep);
          return current >= target ? target : current;
        })
      );

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-primary text-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="space-y-2 p-4 rounded-2xl hover:bg-white/5 transition-colors duration-300">
                <div className="mx-auto w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-100" />
                </div>
                <div>
                  <span className="text-3xl md:text-5xl font-extrabold tracking-tight block">
                    {counts[idx]}
                    {stat.suffix}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-blue-100/80 block uppercase tracking-wider mt-1">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
