import { GraduationCap, ArrowRight, Award, Sparkles, BookOpen } from 'lucide-react';

interface HeroProps {
  onExploreCourses: () => void;
  onEnrollNow: () => void;
}

export default function Hero({ onExploreCourses, onEnrollNow }: HeroProps) {
  return (
    <section className="relative min-h-[640px] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-12 pb-16 bg-gradient-to-b from-slate-50 to-white">
      {/* Decorative vector sparks */}
      <div className="absolute top-1/4 left-10 md:left-20 text-blue-100 animate-bounce delay-75">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute bottom-1/4 right-10 md:right-20 text-purple-100 animate-pulse">
        <Award className="w-10 h-10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Accent Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in">
          <GraduationCap className="w-4 h-4" />
          <span>Award-Winning Digital Institute</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-none">
          Learn Today, <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Lead Tomorrow</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Unlock your potential with MahaLearn Academy. Join thousands of students mastering the world's most in-demand technical skills with expert industry mentors.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onEnrollNow}
            className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            <span>Enroll Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onExploreCourses}
            className="w-full sm:w-auto bg-white border-2 border-slate-200 hover:border-primary text-slate-800 hover:text-primary px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Courses</span>
          </button>
        </div>
      </div>

      {/* Hero Visual Image */}
      <div className="relative z-10 mt-16 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
        <img
          className="w-full aspect-video object-cover hover:scale-102 transition-transform duration-700"
          alt="Diverse students in a modern collaborative workspace with laptops"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVQvw-L5B9JjnY6Bmk36qk8J_Rmcfr41nfmhNYx0sy9u55o-OmsfFKR11iJjCbihEv3re79Sa5MNOOPjOXXuijcoUnzj3Dvw5Hvn6YtMbqdw156evnGIhvyKQmEsAlfeYbOTfeH2R1H3cEM8ue43D7XgzsnrR93SZfxSjcwwJqYDQHSwvQeSAj_yMI-EvtvnlHBaOLPCWu0rxdge_WcPXIUGsZOmAV5CicVyoKhL9Lt7Iefw8drsO_SwEVGfVaGxsZCsAP9d2Q4Yk"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
