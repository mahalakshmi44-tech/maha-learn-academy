import { Award, Lightbulb, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'Curated curriculum led by industry seniors to bridge theoretical gaps.',
      color: 'text-secondary bg-secondary/10',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Lab',
      description: 'Hands-on sandboxed labs simulating real high-traffic tech deployments.',
      color: 'text-primary bg-primary/10',
    },
    {
      icon: ShieldCheck,
      title: 'Global Standards',
      description: 'Verifiable credentials trusted by tier-1 hiring networks.',
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      icon: Zap,
      title: 'Agile Mentorship',
      description: '1:1 weekly reviews to fine-tune project code & architectural skills.',
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-slate-50 scroll-mt-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Area */}
        <div className="space-y-6">
          <div className="inline-block">
            <span className="text-secondary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-secondary/10">
              Our Mission
            </span>
          </div>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A Fictional Academy Dedicated to Quality Education
          </h3>
          <p className="text-base text-slate-600 leading-relaxed">
            MahaLearn Academy was founded on the principal that high-quality technical education must be both universally accessible and thoroughly practical. Our course blueprints are designed in collaboration with active industry veterans to bridge the gap between academic theory and high-frequency real-world application.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            We do not just teach syntax or code libraries; we foster analytical, problem-solving mindsets and collaborative leadership capacities that empower our students throughout their lifelong professional journeys.
          </p>

          <div className="pt-4 flex items-center gap-6">
            <div className="border-l-4 border-primary pl-4">
              <span className="block text-2xl font-bold text-slate-900">100%</span>
              <span className="text-xs text-slate-500 font-semibold uppercase">Practical Curriculum</span>
            </div>
            <div className="border-l-4 border-secondary pl-4">
              <span className="block text-2xl font-bold text-slate-900">200+</span>
              <span className="text-xs text-slate-500 font-semibold uppercase">Hiring Partners</span>
            </div>
          </div>
        </div>

        {/* Feature badges grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className={`bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col hover:shadow-md transition-all duration-300 ${
                  idx % 2 === 1 ? 'sm:translate-y-6' : ''
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${val.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-slate-900 mb-2">{val.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
