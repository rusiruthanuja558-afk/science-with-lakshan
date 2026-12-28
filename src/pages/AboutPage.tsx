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
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F0F9FF] border border-[#DDF2FF] p-2 shadow-[0_18px_40px_-20px_rgba(33,150,210,0.28)]">
            <img
              src={aboutPhoto}
              alt="Lakshan Hettiarachchi — Science Teacher"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-xl object-cover object-top"
            />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F0F9FF] border border-[#DDF2FF] p-2 shadow-[0_14px_32px_-18px_rgba(33,150,210,0.22)]">
            <img
              src={heroPhoto}
              alt="Lakshan Hettiarachchi — Studio Portrait"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full rounded-xl object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#2196D2]">Teacher Profile</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183153] tracking-tight">
              {settings.teacherName}
            </h1>
            <p className="text-base text-[#64748B]">{settings.tagline}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#DDF2FF]">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#183153]">
                <GraduationCap className="w-4 h-4 text-[#2196D2]" />
                Academic Qualification
              </div>
              <p className="text-sm text-[#64748B]">{settings.qualifications}</p>
              <p className="text-sm text-[#64748B]">{settings.university}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#183153]">
                <BookOpen className="w-4 h-4 text-[#2196D2]" />
                Subject &amp; Medium
              </div>
              <p className="text-sm text-[#64748B]">{settings.subject}</p>
              <p className="text-sm text-[#64748B]">{settings.medium}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#183153]">හැඳින්වීම (Sinhala Introduction)</h2>
            <p className="text-base text-[#183153]/90 leading-relaxed font-sinhala whitespace-pre-line">
              {settings.aboutSinhala}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#183153]">Teaching Focus</h2>
            <p className="text-base text-[#64748B] leading-relaxed whitespace-pre-line">
              {settings.aboutEnglish}
            </p>
            <ul className="space-y-2.5 text-sm text-[#64748B] pt-2">
              <li className="pb-2 border-b border-[#DDF2FF]">
                Clear theory instruction across Biology, Chemistry, and Physics units
              </li>
              <li className="pb-2 border-b border-[#DDF2FF]">
                Unit-end revision sessions to reinforce key scientific concepts
              </li>
              <li className="pb-2 border-b border-[#DDF2FF]">
                Practical-oriented explanations aligned with the Sri Lankan O/L syllabus
              </li>
              <li>Complete question paper discussions for exam preparation</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              to="/register"
              className="btn-blue-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Register for Classes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#2196D2]" />
              WhatsApp {settings.whatsappNumber}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
