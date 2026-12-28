import { Link } from 'react-router-dom';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';

export function Footer() {
  const { settings } = useAuth();
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like information about O/L Science classes.'
  );
  const fbUrl = sanitizeSafeUrl(settings.facebookUrl);
  const ttUrl = sanitizeSafeUrl(settings.tiktokUrl);

  return (
    <footer className="bg-[#050E1D] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="lg" />
              <div>
                <p className="text-base font-bold text-white tracking-tight">
                  {settings.siteName}
                </p>
                <p className="text-xs text-cyan-300/90 mt-0.5">{settings.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {settings.teacherName} — {settings.qualifications}, {settings.university}.{' '}
              {settings.subject} ({settings.medium}).
            </p>
          </div>

          {/* Public links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Teacher
                </Link>
              </li>
              <li>
                <Link to="/physical-classes" className="hover:text-white transition-colors">
                  Physical Classes
                </Link>
              </li>
              <li>
                <Link to="/online-classes" className="hover:text-white transition-colors">
                  Online Classes (Zoom)
                </Link>
              </li>
              <li>
                <Link to="/timetable" className="hover:text-white transition-colors">
                  Class Timetable
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Class Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Resources */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/tutes" className="hover:text-white transition-colors">
                  PDF Tutes & Notes
                </Link>
              </li>
              <li>
                <Link to="/videos" className="hover:text-white transition-colors">
                  Video Lessons
                </Link>
              </li>
              <li>
                <Link to="/youtube" className="hover:text-white transition-colors">
                  YouTube Videos
                </Link>
              </li>
              <li>
                <Link to="/announcements" className="hover:text-white transition-colors">
                  Announcements
                </Link>
              </li>
              <li>
                <Link to="/student" className="hover:text-white transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {settings.whatsappNumber}</span>
              </a>
              <div>
                <span className="text-slate-500">Facebook: </span>
                {fbUrl ? (
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
                  >
                    {settings.facebookName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-slate-300">{settings.facebookName}</span>
                )}
              </div>
              <div>
                <span className="text-slate-500">TikTok: </span>
                {ttUrl ? (
                  <a
                    href={ttUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
                  >
                    {settings.tiktokName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-slate-300">{settings.tiktokName}</span>
                )}
              </div>
              <div className="pt-1">
                <Link
                  to="/contact"
                  className="text-slate-200 underline underline-offset-4 hover:text-cyan-300 transition-colors"
                >
                  Send an inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Science with Lakshan. All Rights Reserved.</p>
          <p>Designed &amp; Developed by RIXORA STUDIO.</p>
        </div>
      </div>
    </footer>
  );
}
