import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/lessons', label: 'Lessons' },
  { to: '/explore-science', label: 'Science Topics' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const EXTRA_MOBILE_LINKS = [
  { to: '/explore-science/biology', label: 'Biology – ජීව විද්‍යාව' },
  { to: '/explore-science/chemistry', label: 'Chemistry – රසායන විද්‍යාව' },
  { to: '/explore-science/physics', label: 'Physics – භෞතික විද්‍යාව' },
  { to: '/physical-classes', label: 'Physical Classes' },
  { to: '/online-classes', label: 'Online Classes (Zoom)' },
  { to: '/timetable', label: 'Class Timetable' },
  { to: '/tutes', label: 'PDF Tutes & Notes' },
  { to: '/videos', label: 'Video Lessons' },
  { to: '/youtube', label: 'YouTube Library' },
  { to: '/announcements', label: 'Announcements' },
];

export function Navbar() {
  const { user, isAdmin, settings } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global keyboard shortcut: Ctrl+K / Cmd+K opens search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const primaryActionTo = isAdmin
    ? '/admin'
    : settings.studentLoginEnabled
    ? user
      ? '/student'
      : '/login'
    : '/register';
  const primaryActionLabel = isAdmin
    ? 'Admin Portal'
    : settings.studentLoginEnabled
    ? user
      ? 'Student Portal'
      : 'Student Login'
    : 'Register Now';

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#DDF2FF] shadow-[0_2px_18px_-8px_rgba(33,150,210,0.18)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand mark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0"
          >
            <BrandLogo size="sm" />
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#183153]">
              Science with Lakshan
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#64748B]"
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

          {/* Zone 3: Search trigger + 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search lessons, topics, and resources"
              title="Search (Ctrl+K)"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/70 hover:bg-[#DDF2FF] text-[#183153] transition-colors shrink-0"
            >
              <Search className="w-4 h-4 text-[#2196D2]" />
            </button>

            <Link
              to={primaryActionTo}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl btn-blue-gradient whitespace-nowrap shrink-0"
            >
              {primaryActionLabel}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#183153] hover:bg-[#F0F9FF] transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet slide-down drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-[#DDF2FF] px-4 pt-3 pb-5 space-y-3 max-h-[82vh] overflow-y-auto shadow-xl"
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-sm text-[#64748B] hover:text-[#183153] transition-colors text-left"
            >
              <Search className="w-4 h-4 text-[#2196D2] shrink-0" />
              Search lessons, topics, or resources...
            </button>

            <div className="space-y-1">
              {PRIMARY_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={Boolean(link.end)}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F0F9FF] text-[#2196D2]'
                        : 'text-[#183153] hover:bg-[#F0F9FF]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-2 border-t border-[#DDF2FF] space-y-1">
              <p className="px-3.5 pb-1 text-xs font-semibold text-[#64748B]">
                More Sections
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {EXTRA_MOBILE_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F0F9FF] text-[#2196D2] font-semibold'
                          : 'text-[#64748B] hover:text-[#183153] hover:bg-[#F0F9FF]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#DDF2FF]">
              <Link
                to={primaryActionTo}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center px-4 py-3 rounded-xl btn-blue-gradient text-sm font-semibold"
              >
                {primaryActionLabel}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
