import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import BentoGrid from './components/BentoGrid';
import Stats from './components/Stats';
import Mentors from './components/Mentors';
import CampusLife from './components/CampusLife';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isDashboardOpen, setIsDashboardOpen] = React.useState(false);
  const [enrollCourseId, setEnrollCourseId] = React.useState<string | undefined>(undefined);

  const handleToggleDashboard = () => {
    setIsDashboardOpen(!isDashboardOpen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollNowHero = () => {
    // Scroll smoothly to courses section
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    // Auto trigger enrollment for the first course
    setEnrollCourseId('course-1');
  };

  const handleExploreCoursesHero = () => {
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearEnroll = () => {
    setEnrollCourseId(undefined);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-primary/20 selection:text-primary">
      <div>
        {/* Responsive Navbar Navigation */}
        <Header
          isDashboardOpen={isDashboardOpen}
          onToggleDashboard={handleToggleDashboard}
        />

        {isDashboardOpen ? (
          /* Interactive Student Portal Workspace */
          <Dashboard />
        ) : (
          /* Public Informational Landing Page */
          <main className="animate-in fade-in duration-300">
            {/* Visual Hero Banner */}
            <Hero
              onExploreCourses={handleExploreCoursesHero}
              onEnrollNow={handleEnrollNowHero}
            />

            {/* Curriculum portfolio and multi-step enrollment forms */}
            <Courses
              onEnrollCourseId={enrollCourseId}
              onClearEnrollCourseId={handleClearEnroll}
            />

            {/* Mission statement & core badge indicators */}
            <About />

            {/* Why Choose Us: Pillars bento grid */}
            <BentoGrid />

            {/* Dynamic statistics counters */}
            <Stats />

            {/* Mentors profile roster and calendars */}
            <Mentors />

            {/* Campus life image lightbox library */}
            <CampusLife />

            {/* Testimonials customer slide & submit feeds */}
            <Testimonials />

            {/* FAQ accordions */}
            <FAQ />

            {/* Map coordinates and Topic-specific admissions desk */}
            <Contact />
          </main>
        )}
      </div>

      {/* Footer link index */}
      <Footer />
    </div>
  );
}
