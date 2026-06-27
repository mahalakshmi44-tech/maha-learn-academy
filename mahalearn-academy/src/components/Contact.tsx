import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    topic: 'Admissions Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all the fields before submitting.');
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      topic: 'Admissions Inquiry',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side Details Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-primary/10">
              Get in Touch
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Connect With Our Admissions Desk
            </h3>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Have questions about program curricula, tuition installments, or scheduling counseling sessions? Reach out and we will clear up any confusion.
            </p>
          </div>

          <div className="space-y-6">
            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h6 className="font-bold text-slate-900 text-sm sm:text-base">Our Location</h6>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">123 Academy Road, T. Nagar, Chennai, India</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h6 className="font-bold text-slate-900 text-sm sm:text-base">Phone Number</h6>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">+91 98765 43210</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h6 className="font-bold text-slate-900 text-sm sm:text-base">Email Address</h6>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">admissions@mahalearn.edu</p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h6 className="font-bold text-slate-900 text-sm sm:text-base">Working Hours</h6>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Mon - Sat: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* Chennai map asset from HTML block */}
          <div className="h-56 rounded-2xl overflow-hidden shadow-md border-4 border-slate-50 relative group">
            <img
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              alt="Chennai Campus Coordinates Map"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9OJgpIjGCyQPetMfU-ApuuDd5vc54MBwaVATBkd3GUShrblpZ6q_kPAjgUCi0p0qSi6stgQRciL4FYfvk7VzuH_E5Tc4zcBpyc8NeW-xMXa7Rua30IV-1piE1vdnoIhFq1pS5ezhLjEpOjbiFOZoyh6gWzu80MpWeYq01OY24MPLjOPiRcxrvTTZ32yFZ67Sd8sKlx2ImBg6pUd3x6AVrDIkHtSPPEGTuiX9qNWhk9RVhRhDy9w9uy3DBO5HyEN7hktSv3LpT5Hk"
            />
            <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider">
              Chennai Campus
            </div>
          </div>
        </div>

        {/* Right Side Interactive Contact Form Column */}
        <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
          {submitted ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-xl">Inquiry Sent Successfully!</h4>
                <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. Your inquiry regarding <span className="font-bold text-slate-800">{formData.topic}</span> has been logged. An academic adviser will contact you shortly.
                </p>
              </div>
              <button
                onClick={resetForm}
                className="mt-4 px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-bold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h4 className="font-extrabold text-slate-900 text-lg border-b border-slate-200 pb-3 mb-2">
                Leave a Message
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Sneha Nair"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all shadow-inner"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="E.g. sneha@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Inquiry Topic */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 outline-none transition-all cursor-pointer"
                >
                  <option value="Admissions Inquiry">Admissions Inquiry</option>
                  <option value="Placement Cell">Placement Cell & Partners</option>
                  <option value="Syllabus/Course Details">Syllabus & Course Structure</option>
                  <option value="Corporate Tech Training">Corporate Tech Training</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Your Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detail your academic/career goals, previous technical exposure (if any), and when you prefer a callback..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all shadow flex items-center justify-center gap-2 group"
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                <span>Submit Admissions Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
