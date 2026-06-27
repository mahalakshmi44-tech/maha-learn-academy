import React from 'react';
import { faqData } from '../data';
import { ChevronDown, HelpCircle, GraduationCap } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 px-4 bg-slate-50 scroll-mt-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-primary/10">
            Faq Directory
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Common Questions Answered
          </h3>
          <p className="text-sm sm:text-base text-slate-500">
            Have questions about admission tracks, placements, or curriculum structures? Find answers below.
          </p>
        </div>

        {/* Interactive Accordion Stack */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Accordion trigger line */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base leading-tight">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                {/* Answer area container with smooth details */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="border-t border-slate-50 pt-4 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                      {item.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic bottom CTA support */}
        <div className="mt-12 bg-primary/5 p-6 rounded-2xl border border-primary/10 text-center space-y-2">
          <h5 className="font-bold text-slate-800 text-sm flex items-center justify-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-primary animate-pulse" />
            <span>Still have questions about curriculum or batch schedules?</span>
          </h5>
          <p className="text-xs text-slate-500">
            Reach out to our counselor directly on admissions@mahalearn.edu or call us at +91 98765 43210.
          </p>
        </div>
      </div>
    </section>
  );
}
