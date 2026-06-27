import { School, Facebook, Twitter, Instagram, Linkedin, Mail, Github } from 'lucide-react';

export default function Footer() {
  const socialButtons = [
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 w-full rounded-t-[32px] overflow-hidden mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Brand */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <School className="text-white w-6 h-6" />
            </div>
            <h4 className="font-sans text-xl font-bold text-white tracking-tight leading-none">
              MahaLearn Academy
            </h4>
          </div>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Empowering the next generation of engineers, builders, and designers through practical, expert-led, and affordable curriculum. Learn today, lead tomorrow.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 pt-2">
            {socialButtons.map((btn) => {
              const Icon = btn.icon;
              return (
                <a
                  key={btn.label}
                  href={btn.href}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
                  aria-label={btn.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h5 className="font-extrabold text-white text-xs uppercase tracking-widest">Quick Links</h5>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#courses" className="hover:text-primary hover:underline transition-colors">
                Courses Catalog
              </a>
            </li>
            <li>
              <a href="#mentors" className="hover:text-primary hover:underline transition-colors">
                Certified Mentors
              </a>
            </li>
            <li>
              <a href="#campus-life" className="hover:text-primary hover:underline transition-colors">
                Campus life gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-primary hover:underline transition-colors">
                Contact Counselor
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="md:col-span-4 space-y-4">
          <h5 className="font-extrabold text-white text-xs uppercase tracking-widest">Legal & Operations</h5>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="hover:text-primary cursor-pointer hover:underline transition-colors">
                Privacy Protection Policy
              </span>
            </li>
            <li>
              <span className="hover:text-primary cursor-pointer hover:underline transition-colors">
                Terms & Service Licenses
              </span>
            </li>
            <li>
              <span className="hover:text-primary cursor-pointer hover:underline transition-colors">
                Corporate Inquiries
              </span>
            </li>
            <li>
              <span className="hover:text-primary cursor-pointer hover:underline transition-colors">
                Chennai Educational Board
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>© 2026 MahaLearn Academy. Developed as an interactive React application for demo purposes.</p>
      </div>
    </footer>
  );
}
