import React from 'react';
import { Course } from '../types';
import { coursesData } from '../data';
import { Search, SlidersHorizontal, BookOpen, Clock, Star, Users, ArrowRight, CheckCircle2, User, Mail, Phone, Calendar, Download, X } from 'lucide-react';

interface CoursesProps {
  onEnrollCourseId?: string;
  onClearEnrollCourseId?: () => void;
}

export default function Courses({ onEnrollCourseId, onClearEnrollCourseId }: CoursesProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [sortBy, setSortBy] = React.useState<string>('popular');
  const [enrollingCourse, setEnrollingCourse] = React.useState<Course | null>(null);

  // Form states
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    phone: '',
    batchType: 'weekday-live',
    referral: 'google'
  });
  const [enrollStep, setEnrollStep] = React.useState<'form' | 'success'>('form');
  const [studentId, setStudentId] = React.useState('');

  // Handle outside activation of enrollment from Hero or other components
  React.useEffect(() => {
    if (onEnrollCourseId) {
      const course = coursesData.find(c => c.id === onEnrollCourseId);
      if (course) {
        setEnrollingCourse(course);
        setEnrollStep('form');
      }
    }
  }, [onEnrollCourseId]);

  const categories = ['All', 'Development', 'Design', 'Data Science', 'Enterprise'];

  // Filter & Sort
  const filteredCourses = coursesData.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.studentsCount - a.studentsCount; // default: popular
  });

  const handleEnrollClick = (course: Course) => {
    setEnrollingCourse(course);
    setEnrollStep('form');
    // Generate a secure, mock student ID
    setStudentId(`ML-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleCloseModal = () => {
    setEnrollingCourse(null);
    if (onClearEnrollCourseId) {
      onClearEnrollCourseId();
    }
    // reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      batchType: 'weekday-live',
      referral: 'google'
    });
    setEnrollStep('form');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Please fill out all fields.');
      return;
    }
    setEnrollStep('success');
  };

  return (
    <section id="courses" className="py-20 px-4 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl space-y-3">
            <span className="text-primary font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full bg-primary/10">
              Syllabus Portfolio
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Explore Our Professional Programs
            </h3>
            <p className="text-base text-slate-500 leading-relaxed">
              Hand-picked curriculums led by senior architects, designed to advance your skills from zero to industrial master level.
            </p>
          </div>
        </div>

        {/* Filters, Search and Sorting Controls */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-200/60">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & Sort Selection */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative w-full sm:flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title, description, or specific skills (e.g. React, Spring Boot...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all shadow-inner"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 bg-white px-3 py-2 border border-slate-200 rounded-xl shadow-sm">
              <SlidersHorizontal className="text-slate-400 w-4 h-4" />
              <span className="text-xs font-semibold text-slate-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-sm font-semibold text-slate-700 outline-none pr-4 cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* No results state */}
        {sortedCourses.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h4 className="font-bold text-slate-700 text-lg">No Programs Match Your Criteria</h4>
            <p className="text-sm text-slate-400 mt-1">Try resetting the search query or exploring other categories.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Card Image */}
              <div className="h-44 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={course.title}
                  src={course.image}
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-slate-900/70 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                  {course.category}
                </span>
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm text-xs font-bold text-slate-800">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{course.rating}</span>
                </div>
              </div>

              {/* Content body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors line-clamp-1 mb-2">
                    {course.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
                    {course.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 mb-6">
                    {course.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="px-1.5 py-0.5 bg-slate-50 text-slate-400 rounded text-[10px] font-bold">
                        +{course.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Metadata */}
                <div>
                  <div className="flex items-center justify-between text-slate-400 text-xs mb-4 pt-4 border-t border-slate-100/60">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.studentsCount} Students</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block leading-none">
                        Tuition Fee
                      </span>
                      <span className="text-2xl font-black text-primary">${course.price}</span>
                    </div>
                    <button
                      onClick={() => handleEnrollClick(course)}
                      className="bg-primary/5 hover:bg-primary text-primary hover:text-white p-3 rounded-xl transition-all duration-300"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Multi-Step Enrollment Modal */}
      {enrollingCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop blur overlay */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
            onClick={handleCloseModal}
          />

          {/* Modal Container */}
          <div className="relative bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
            
            {/* Header bar */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-800">Academy Enrollment Form</h4>
                <p className="text-xs text-slate-400">Step your career up to elite status</p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {enrollStep === 'form' ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  
                  {/* Chosen Course Banner */}
                  <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-2xl border border-primary/10">
                    <img
                      className="w-16 h-12 rounded-lg object-cover"
                      alt={enrollingCourse.title}
                      src={enrollingCourse.image}
                    />
                    <div>
                      <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold uppercase">
                        {enrollingCourse.category}
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm mt-1">{enrollingCourse.title}</h5>
                      <span className="text-xs font-extrabold text-primary">${enrollingCourse.price} Total Tuition</span>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="text"
                          required
                          placeholder="E.g. Vivek Karthik"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="email"
                          required
                          placeholder="E.g. vivek@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="tel"
                          required
                          placeholder="E.g. +91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm text-slate-800 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Batch Type Choice */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-2">
                        Preferred Learning Batch
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <label className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                          formData.batchType === 'weekday-live'
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}>
                          <input
                            type="radio"
                            name="batchType"
                            value="weekday-live"
                            checked={formData.batchType === 'weekday-live'}
                            onChange={() => setFormData({ ...formData, batchType: 'weekday-live' })}
                            className="sr-only"
                          />
                          <span className="font-bold text-xs">Weekday</span>
                          <span className="text-[9px] mt-0.5">Mon-Fri (Live)</span>
                        </label>

                        <label className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                          formData.batchType === 'weekend-live'
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}>
                          <input
                            type="radio"
                            name="batchType"
                            value="weekend-live"
                            checked={formData.batchType === 'weekend-live'}
                            onChange={() => setFormData({ ...formData, batchType: 'weekend-live' })}
                            className="sr-only"
                          />
                          <span className="font-bold text-xs">Weekend</span>
                          <span className="text-[9px] mt-0.5">Sat-Sun (Live)</span>
                        </label>

                        <label className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                          formData.batchType === 'self-paced'
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}>
                          <input
                            type="radio"
                            name="batchType"
                            value="self-paced"
                            checked={formData.batchType === 'self-paced'}
                            onChange={() => setFormData({ ...formData, batchType: 'self-paced' })}
                            className="sr-only"
                          />
                          <span className="font-bold text-xs">Self-Paced</span>
                          <span className="text-[9px] mt-0.5">Hybrid Portal</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Submission and Terms */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Confirm Free Application</span>
                    </button>
                    <p className="text-[10px] text-slate-400 text-center mt-3 leading-relaxed">
                      By proceeding, you agree to our terms of learning service. No upfront payment required; our counselor will verify program eligibility via call.
                    </p>
                  </div>
                </form>
              ) : (
                /* Success student badge generation */
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h5 className="text-xl font-extrabold text-slate-800">Enrollment Application Confirmed!</h5>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1">
                      Welcome to MahaLearn, <span className="font-bold text-slate-800">{formData.fullName}</span>! Your digital student credentials have been generated.
                    </p>
                  </div>

                  {/* Student ID Badge Component */}
                  <div className="max-w-xs mx-auto bg-gradient-to-br from-primary to-secondary p-1 rounded-2xl shadow-xl">
                    <div className="bg-white rounded-[14px] p-5 text-left border border-white/20 relative overflow-hidden">
                      {/* background watermarks */}
                      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
                        <BookOpen className="w-40 h-40 text-slate-900" />
                      </div>

                      <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-3">
                        <div>
                          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block">
                            Student ID Card
                          </span>
                          <span className="text-xs font-bold text-primary">MahaLearn Academy</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                          {studentId}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Student Name</span>
                          <span className="text-sm font-bold text-slate-800">{formData.fullName}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Selected Program</span>
                          <span className="text-xs font-semibold text-slate-700 line-clamp-1">
                            {enrollingCourse.title}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-50">
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Batch</span>
                            <span className="text-[10px] font-bold text-slate-700 capitalize">
                              {formData.batchType.replace('-', ' ')}
                            </span>
                          </div>
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase tracking-wider block">Status</span>
                            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                              <span>Verified</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="pt-4 flex items-center gap-3 justify-center">
                    <button
                      onClick={() => {
                        // Simulate badge download
                        alert('Your Digital ID card has been downloaded to your device as a mockup PNG!');
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download ID</span>
                    </button>
                    <button
                      onClick={handleCloseModal}
                      className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl transition-all shadow"
                    >
                      <span>Close Details</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
