import React from 'react';
import { Testimonial } from '../types';
import { testimonialsData } from '../data';
import { Star, MessageSquarePlus, PenLine, User, Check, Quote } from 'lucide-react';

export default function Testimonials() {
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>(testimonialsData);
  const [filterCategory, setFilterCategory] = React.useState('All');
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  // Review form states
  const [newReview, setNewReview] = React.useState({
    name: '',
    role: '',
    content: '',
    category: 'Development',
    rating: 5,
  });
  const [formSuccess, setFormSuccess] = React.useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.role || !newReview.content) {
      alert('Please fill out all the fields before submitting.');
      return;
    }

    // Generate initials
    const initials = newReview.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'ST';

    const submittedReview: Testimonial = {
      id: `custom-review-${Date.now()}`,
      name: newReview.name,
      initials,
      role: newReview.role,
      content: newReview.content,
      rating: newReview.rating,
      category: newReview.category,
      date: 'Just now',
    };

    setTestimonials([submittedReview, ...testimonials]);
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setIsFormOpen(false);
      // Reset form
      setNewReview({
        name: '',
        role: '',
        content: '',
        category: 'Development',
        rating: 5,
      });
    }, 2000);
  };

  const categories = ['All', 'Development', 'Design', 'Data Science'];

  const filteredReviews = testimonials.filter(
    (item) => filterCategory === 'All' || item.category === filterCategory
  );

  return (
    <section id="testimonials" className="py-20 px-4 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl space-y-3">
            <span className="text-secondary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-secondary/10">
              Student Stories
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              What Our Graduates Say
            </h3>
            <p className="text-base text-slate-500">
              Hear directly from engineers and creative designers who completed our immersive tech cohorts.
            </p>
          </div>

          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="self-start md:self-auto bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-sm shrink-0"
          >
            <PenLine className="w-4 h-4" />
            <span>Write a Testimonial</span>
          </button>
        </div>

        {/* Dynamic Review Submission Form */}
        {isFormOpen && (
          <div className="mb-12 bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-inner max-w-xl mx-auto animate-in fade-in slide-in-from-top-4 duration-200">
            {formSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-slate-800">Testimonial Published!</h5>
                <p className="text-xs text-slate-500">
                  Thank you! Your testimonial has been instantly appended to our community review feed.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <MessageSquarePlus className="w-4 h-4 text-primary" />
                    <span>Share Your Success Journey</span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Sneha Nair"
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                  {/* Role */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                      Course Completed / Current Job Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Junior UI Specialist"
                      value={newReview.role}
                      onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Category */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                      Program Category
                    </label>
                    <select
                      value={newReview.category}
                      onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                    >
                      <option value="Development">Development</option>
                      <option value="Design">Design</option>
                      <option value="Data Science">Data Science</option>
                    </select>
                  </div>

                  {/* Rating selection */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                      Overall Rating (Stars)
                    </label>
                    <div className="flex items-center gap-1.5 h-10 px-2 bg-white border border-slate-200 rounded-lg">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: num })}
                          className="p-0.5 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              num <= newReview.rating ? 'fill-current text-amber-500' : 'text-slate-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review content */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                    Your Testimonial Review Text
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe how MahaLearn Academy helped you master Figma heuristics, deployment paradigms, or Spring boot microservices..."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition-all shadow"
                >
                  Publish My Review
                </button>
              </form>
            )}
          </div>
        )}

        {/* Category filtering tab list */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filterCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal Card Feed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute right-4 top-4 text-slate-200/50 pointer-events-none">
                <Quote className="w-8 h-8 rotate-180" />
              </div>

              {/* Review Text */}
              <p className="text-sm font-medium italic text-slate-600 leading-relaxed relative z-10 mb-6">
                "{testimonial.content}"
              </p>

              {/* Student Meta details */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-200/60 mt-auto">
                {/* Custom Avatar or initials */}
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs tracking-tight uppercase border border-primary/20 shrink-0">
                  {testimonial.initials}
                </div>
                <div>
                  <h5 className="font-extrabold text-slate-800 text-sm leading-tight">
                    {testimonial.name}
                  </h5>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
