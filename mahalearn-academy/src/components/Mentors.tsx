import React from 'react';
import { Mentor } from '../types';
import { mentorsData } from '../data';
import { Star, MessageSquare, Calendar, StarHalf, X, Check, ArrowRight } from 'lucide-react';

export default function Mentors() {
  const [selectedMentor, setSelectedMentor] = React.useState<Mentor | null>(null);
  const [isScheduled, setIsScheduled] = React.useState(false);
  const [scheduleDate, setScheduleDate] = React.useState('');
  const [scheduleTime, setScheduleTime] = React.useState('');

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleDate || !scheduleTime) {
      alert('Please choose a date and time slot.');
      return;
    }
    setIsScheduled(true);
  };

  const closeOverlay = () => {
    setSelectedMentor(null);
    setIsScheduled(false);
    setScheduleDate('');
    setScheduleTime('');
  };

  return (
    <section id="mentors" className="py-20 px-4 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-primary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-primary/10">
            Certified Faculty
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Meet Your Industry Mentors
          </h3>
          <p className="text-base text-slate-500">
            Learn directly from developers and strategists who build systems used by millions daily.
          </p>
        </div>

        {/* Mentor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentorsData.map((mentor) => (
            <div
              key={mentor.id}
              onClick={() => setSelectedMentor(mentor)}
              className="group flex flex-col items-center text-center cursor-pointer p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-300"
            >
              {/* Photo Frame */}
              <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-all duration-300 mb-5 relative shadow-md">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={mentor.name}
                  src={mentor.image}
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Title & Role */}
              <h5 className="font-extrabold text-lg text-slate-900 leading-tight">
                {mentor.name}
              </h5>
              <p className="text-primary text-xs font-bold uppercase tracking-wider mt-1.5">
                {mentor.role}
              </p>
              <p className="text-slate-400 text-xs font-semibold mt-1">
                {mentor.experience} Industry Exp
              </p>

              {/* Stars & CTA */}
              <div className="flex items-center gap-1.5 mt-3">
                <div className="flex text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="text-xs font-bold text-slate-500">{mentor.rating}</span>
              </div>

              <span className="text-xs text-primary font-bold mt-4 flex items-center gap-1 group-hover:underline opacity-0 group-hover:opacity-100 transition-all">
                <span>View Bio & Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail & Booking Dialog */}
      {selectedMentor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={closeOverlay} />

          <div className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 grid md:grid-cols-12 max-h-[90vh] overflow-y-auto">
            {/* Topbar close button */}
            <button
              onClick={closeOverlay}
              className="absolute top-4 right-4 z-10 p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left profile Column */}
            <div className="md:col-span-5 bg-slate-50 p-6 flex flex-col items-center text-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-md mb-4">
                <img
                  className="w-full h-full object-cover"
                  src={selectedMentor.image}
                  alt={selectedMentor.name}
                />
              </div>
              <h5 className="font-extrabold text-slate-900 text-lg leading-tight">
                {selectedMentor.name}
              </h5>
              <p className="text-xs text-primary font-bold uppercase mt-1 leading-tight">
                {selectedMentor.role}
              </p>
              <div className="bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm mt-3 flex items-center gap-1.5 text-xs font-bold text-slate-600">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{selectedMentor.rating} Rating</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-4">
                EXPERIENCE
              </p>
              <p className="text-xs font-semibold text-slate-700">{selectedMentor.experience} in Tech</p>
            </div>

            {/* Right Booking details Column */}
            <div className="md:col-span-7 p-6 flex flex-col justify-between">
              <div>
                <h6 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-2">
                  Biography
                </h6>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  {selectedMentor.bio}
                </p>

                {/* 1:1 Booking Form */}
                <h6 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>Book a free 1:1 Consultation</span>
                </h6>

                {!isScheduled ? (
                  <form onSubmit={handleBookSession} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                          Choose Date
                        </label>
                        <input
                          type="date"
                          required
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                          Available Slot
                        </label>
                        <select
                          required
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold outline-none focus:border-primary"
                        >
                          <option value="">-- Choose Slot --</option>
                          <option value="10:00 AM">10:00 AM - 10:30 AM</option>
                          <option value="02:00 PM">02:00 PM - 02:30 PM</option>
                          <option value="04:30 PM">04:30 PM - 05:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition-all shadow"
                    >
                      Confirm Session Time
                    </button>
                  </form>
                ) : (
                  <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl border border-emerald-100 flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-xs block">Consultation Scheduled!</span>
                      <p className="text-[11px] leading-relaxed mt-0.5">
                        Your appointment has been set on <span className="font-semibold">{scheduleDate}</span> at <span className="font-semibold">{scheduleTime}</span>. A calendar link has been sent to your student mail.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-[10px] text-slate-400">
                <span>Direct Office: T. Nagar, Chennai</span>
                <span>Active 10 AM - 7 PM</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
