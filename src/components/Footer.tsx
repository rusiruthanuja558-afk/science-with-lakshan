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
    <footer className="bg-[#F0F9FF] text-[#64748B] border-t border-[#DDF2FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="lg" />
              <div>
                <p className="text-base font-bold text-[#183153] tracking-tight">
                  {settings.siteName}
                </p>
                <p className="text-xs text-[#2196D2] font-medium mt-0.5">{settings.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed max-w-sm">
              {settings.teacherName} — {settings.qualifications}, {settings.university}.{' '}
              {settings.subject} ({settings.medium}).
            </p>
          </div>

          {/* Public links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#183153]">Platform</h3>
            <ul className="space-y-2 text-sm text-[#64748B]">
              <li>
                <Link to="/about" className="hover:text-[#2196D2] transition-colors">
                  About Teacher
                </Link>
              </li>
              <li>
                <Link to="/physical-classes" className="hover:text-[#2196D2] transition-colors">
                  Physical Classes
                </Link>
              </li>
              <li>
                <Link to="/online-classes" className="hover:text-[#2196D2] transition-colors">
                  Online Classes (Zoom)
                </Link>
              </li>
              <li>
                <Link to="/timetable" className="hover:text-[#2196D2] transition-colors">
                  Class Timetable
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#2196D2] transition-colors">
                  Class Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Resources */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#183153]">Explore Science</h3>
            <ul className="space-y-2 text-sm text-[#64748B]">
              <li>
                <Link to="/lessons" className="hover:text-[#2196D2] transition-colors">
                  All Lessons (35 Units)
                </Link>
              </li>
              <li>
                <Link to="/explore-science" className="hover:text-[#2196D2] transition-colors">
                  Science Topics
                </Link>
              </li>
              <li>
                <Link to="/explore-science/biology" className="hover:text-[#2196D2] transition-colors">
                  Biology · ජීව විද්‍යාව
                </Link>
              </li>
              <li>
                <Link to="/explore-science/chemistry" className="hover:text-[#2196D2] transition-colors">
                  Chemistry · රසායන විද්‍යාව
                </Link>
              </li>
              <li>
                <Link to="/explore-science/physics" className="hover:text-[#2196D2] transition-colors">
                  Physics · භෞතික විද්‍යාව
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#2196D2] transition-colors">
                  Learning Resources
                </Link>
              </li>
              <li>
                <Link to="/youtube" className="hover:text-[#2196D2] transition-colors">
                  YouTube Videos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#183153]">Contact</h3>
            <div className="space-y-2.5 text-sm text-[#64748B]">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#2196D2] font-semibold hover:text-[#183153] transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {settings.whatsappNumber}</span>
              </a>
              <div>
                <span className="text-[#64748B]">Facebook: </span>
                {fbUrl ? (
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#183153] hover:text-[#2196D2] transition-colors"
                  >
                    {settings.facebookName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[#183153] font-medium">{settings.facebookName}</span>
                )}
              </div>
              <div>
                <span className="text-[#64748B]">TikTok: </span>
                {ttUrl ? (
                  <a
                    href={ttUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#183153] hover:text-[#2196D2] transition-colors"
                  >
                    {settings.tiktokName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[#183153] font-medium">{settings.tiktokName}</span>
                )}
              </div>
              <div className="pt-1">
                <Link
                  to="/contact"
                  className="text-[#2196D2] font-semibold underline underline-offset-4 hover:text-[#183153] transition-colors"
                >
                  Send an inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DDF2FF] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© 2026 Science with Lakshan. All Rights Reserved.</p>
          <p>Designed &amp; Developed by RIXORA STUDIO.</p>
        </div>
      </div>
    </footer>
  );
}
