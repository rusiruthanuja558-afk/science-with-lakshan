import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, BookOpen, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLIENT_ASSETS } from '../types/platform';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';

export function AboutPage() {
  const { settings } = useAuth();
  const aboutPhoto = sanitizeSafeUrl(settings.aboutPhotoUrl) || CLIENT_ASSETS.teacherAboutPhoto;
  const heroPhoto = sanitizeSafeUrl(settings.heroPhotoUrl) || CLIENT_ASSETS.teacherHeroPhoto;
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I have a question regarding your O/L Science classes.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={aboutPhoto}
              alt="Lakshan Hettiarachchi — Science Teacher"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={heroPhoto}
              alt="Lakshan Hettiarachchi — Studio Portrait"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">Teacher Profile</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071429] tracking-tight">
              {settings.teacherName}
            </h1>
            <p className="text-base text-slate-600">{settings.tagline}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-slate-200">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#071429]">
                <GraduationCap className="w-4 h-4 text-[#1D4ED8]" />
                Academic Qualification
              </div>
              <p className="text-sm text-slate-600">{settings.qualifications}</p>
              <p className="text-sm text-slate-500">{settings.university}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#071429]">
                <BookOpen className="w-4 h-4 text-[#1D4ED8]" />
                Subject &amp; Medium
              </div>
              <p className="text-sm text-slate-600">{settings.subject}</p>
              <p className="text-sm text-slate-500">{settings.medium}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#071429]">හැඳින්වීම (Sinhala Introduction)</h2>
            <p className="text-base text-slate-700 leading-relaxed font-sinhala whitespace-pre-line">
              {settings.aboutSinhala}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#071429]">Teaching Focus</h2>
            <p className="text-base text-slate-600 leading-relaxed whitespace-pre-line">
              {settings.aboutEnglish}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
              <li className="pb-2 border-b border-slate-100">
                Clear theory instruction across Biology, Chemistry, and Physics units
              </li>
              <li className="pb-2 border-b border-slate-100">
                Unit-end revision sessions to reinforce key scientific concepts
              </li>
              <li className="pb-2 border-b border-slate-100">
                Practical-oriented explanations aligned with the Sri Lankan O/L syllabus
              </li>
              <li>Complete question paper discussions for exam preparation</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#071429] text-white text-sm font-semibold hover:bg-[#13315C] transition-colors"
            >
              Register for Classes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 text-[#071429] text-sm font-semibold hover:bg-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#16A34A]" />
              WhatsApp {settings.whatsappNumber}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
