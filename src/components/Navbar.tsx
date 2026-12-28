import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore-science', label: 'Explore Science' },
  { to: '/physical-classes', label: 'Physical' },
  { to: '/online-classes', label: 'Online' },
  { to: '/timetable', label: 'Timetable' },
];

const EXTRA_MOBILE_LINKS = [
  { to: '/explore-science/biology', label: 'Biology – ජීව විද්‍යාව' },
  { to: '/explore-science/chemistry', label: 'Chemistry – රසායන විද්‍යාව' },
  { to: '/explore-science/physics', label: 'Physics – භෞතික විද්‍යාව' },
  { to: '/about', label: 'About Teacher' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/tutes', label: 'PDF Tutes' },
  { to: '/videos', label: 'Video Lessons' },
  { to: '/youtube', label: 'YouTube' },
  { to: '/register', label: 'Register for Classes' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { user, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryActionTo = user ? (isAdmin ? '/admin' : '/student') : '/login';
  const primaryActionLabel = user ? (isAdmin ? 'Admin Portal' : 'Student Portal') : 'Student Login';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#DDF2FF] shadow-[0_2px_16px_-8px_rgba(33,150,210,0.18)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <BrandLogo size="sm" />
          <span className="text-sm sm:text-base font-bold tracking-tight text-[#183153]">
            Science with Lakshan
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B]"
        >
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#2196D2] font-semibold border-[#2196D2]'
                    : 'border-transparent hover:text-[#183153] hover:border-[#DDF2FF]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={primaryActionTo}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg btn-blue-gradient whitespace-nowrap shrink-0"
          >
            {primaryActionLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#183153] hover:bg-[#F0F9FF] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#DDF2FF] px-4 pt-3 pb-5 space-y-1 max-h-[80vh] overflow-y-auto shadow-lg"
        >
          {[...PRIMARY_LINKS, ...EXTRA_MOBILE_LINKS].map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={'end' in link ? Boolean(link.end) : false}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F0F9FF] text-[#2196D2] font-semibold'
                    : 'text-[#183153] hover:bg-[#F0F9FF]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-[#DDF2FF]">
            <Link
              to={primaryActionTo}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center px-4 py-2.5 rounded-lg btn-blue-gradient text-sm font-semibold"
            >
              {primaryActionLabel}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
