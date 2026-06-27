import React from 'react';
import { School, Menu, X, Terminal, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onToggleDashboard: () => void;
  isDashboardOpen: boolean;
}

export default function Header({ onToggleDashboard, isDashboardOpen }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { label: 'Courses', href: '#courses' },
    { label: 'Mentors', href: '#mentors' },
    { label: 'Campus Life', href: '#campus-life' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 w-full z-50 bg-white border-b border-slate-100 shadow-sm h-20 flex items-center">
      <div className="flex justify-between items-center px-4 md:px-8 max-w-7xl mx-auto w-full">
        {/* Logo and Branding */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-all">
            <School className="text-primary w-6 h-6" />
          </div>
          <div>
            <h1 className="font-sans text-xl font-bold text-primary tracking-tight leading-none">
              MahaLearn Academy
            </h1>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block mt-1">
              Learn Today, Lead Tomorrow
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        {!isDashboardOpen && (
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {/* Dashboard Toggle and Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDashboard}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm ${
              isDashboardOpen
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                : 'bg-primary hover:bg-primary-hover text-white'
            }`}
          >
            {isDashboardOpen ? (
              <>
                <span>Landing Page</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <Terminal className="w-4 h-4" />
                <span>Student Portal</span>
              </>
            )}
          </button>

          {!isDashboardOpen && (
            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-slate-600 hover:text-primary p-2 transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && !isDashboardOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Backdrop shadow */}
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          />

          {/* Drawer container */}
          <aside className="absolute right-0 h-full w-72 flex flex-col p-6 bg-white shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex justify-between items-center mb-8">
              <div>
                <span className="font-sans text-lg font-bold text-primary">MahaLearn</span>
                <span className="text-[9px] text-slate-400 block tracking-widest uppercase">
                  Education Hub
                </span>
              </div>
              <button
                onClick={toggleMobileMenu}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={toggleMobileMenu}
                  className="flex items-center justify-between p-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors group"
                >
                  <span>{link.label}</span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <button
                onClick={() => {
                  toggleMobileMenu();
                  onToggleDashboard();
                }}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white p-3 rounded-lg font-semibold text-sm shadow-sm transition-all"
              >
                <Terminal className="w-4 h-4" />
                <span>Go to Student Portal</span>
              </button>
              <p className="text-[10px] text-center text-slate-400 mt-4">
                © 2026 MahaLearn Academy.
              </p>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
