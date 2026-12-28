import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calendar,
  Dna,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  Lock,
  MessageCircle,
  PlayCircle,
  Users,
  Video,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchAnnouncements, fetchYoutubeVideos } from '../lib/firestoreService';
import { Announcement, CLIENT_ASSETS, YoutubeVideo } from '../types/platform';
import { SUBJECT_CATALOG } from '../data/olScienceSyllabus';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';
import { BrandLogo } from '../components/BrandLogo';
import { PdfAdModal } from '../components/PdfAdModal';
import { ScienceBackground } from '../components/ScienceBackground';

export function HomePage() {
  const { settings, user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [ytVideos, setYtVideos] = useState<YoutubeVideo[]>([]);
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    void fetchAnnouncements()
      .then((rows) => setAnnouncements(rows.slice(0, 3)))
      .catch(() => setAnnouncements([]));
    void fetchYoutubeVideos()
      .then((rows) => setYtVideos(rows.slice(0, 3)))
      .catch(() => setYtVideos([]));
  }, []);

  const heroPhoto = sanitizeSafeUrl(settings.heroPhotoUrl) || CLIENT_ASSETS.teacherHeroPhoto;
  const aboutPhoto = sanitizeSafeUrl(settings.aboutPhotoUrl) || CLIENT_ASSETS.teacherAboutPhoto;
  const posterImage = sanitizeSafeUrl(settings.promoPosterUrl) || CLIENT_ASSETS.classPosterImage;
  const promoPdf = sanitizeSafeUrl(settings.promoPdfUrl) || CLIENT_ASSETS.classAdPdf;
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like to inquire about O/L Science classes.'
  );

  return (
    <div>
      {/* 1. HERO SECTION — White & Light Blue with animated science visuals & Teacher Photo 2 */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 text-[#183153] overflow-hidden border-b border-[#DDF2FF]">
        <ScienceBackground />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left content column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-4">
                <BrandLogo size="lg" />
                <div className="text-sm text-[#2196D2] font-semibold leading-snug">
                  <p>{settings.subject}</p>
                  <p className="text-[#64748B] font-normal">{settings.medium}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h1 className="text-[clamp(2.25rem,4.5vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-[#183153] [text-wrap:balance]">
                  {settings.siteName}
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-[#2196D2] font-sinhala tracking-wide">
                  සාමාන්‍ය පෙළ විද්‍යාව — සිංහල මාධ්‍ය පන්ති
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[#DDF2FF] pt-5 max-w-xl">
                <p className="text-base sm:text-lg font-bold text-[#183153]">
                  {settings.teacherName}
                </p>
                <p className="text-sm text-[#64748B] font-medium">{settings.qualifications}</p>
                <p className="text-sm text-[#64748B]">{settings.university}</p>
              </div>

              {/* Primary + secondary CTA buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/register"
                  className="btn-blue-gradient inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap"
                >
                  Register for Classes
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={user ? '/student' : '/login'}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white hover:bg-[#F0F9FF] text-[#183153] border border-[#DDF2FF] shadow-[0_6px_18px_-10px_rgba(33,150,210,0.28)] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {user ? 'Go to Dashboard' : 'Student Login'}
                </Link>
              </div>

              {/* Quiet secondary links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-[#64748B]">
                <Link
                  to="/explore-science"
                  className="inline-flex items-center gap-1.5 hover:text-[#2196D2] transition-colors underline underline-offset-4 decoration-[#38BDF8]/50 hover:decoration-[#2196D2]"
                >
                  <BookOpen className="w-4 h-4 text-[#2196D2]" />
                  Explore Science
                </Link>
                <Link
                  to="/online-classes"
                  className="inline-flex items-center gap-1.5 hover:text-[#2196D2] transition-colors underline underline-offset-4 decoration-[#38BDF8]/50 hover:decoration-[#2196D2]"
                >
                  <Video className="w-4 h-4 text-[#2196D2]" />
                  Online Classes
                </Link>
                <Link
                  to="/timetable"
                  className="inline-flex items-center gap-1.5 hover:text-[#2196D2] transition-colors underline underline-offset-4 decoration-[#38BDF8]/50 hover:decoration-[#2196D2]"
                >
                  <Calendar className="w-4 h-4 text-[#2196D2]" />
                  Class Timetable
                </Link>
              </div>
            </motion.div>

            {/* Right portrait column — Teacher Photograph 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[400px]">
                <div
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2196D2]/20 via-[#38BDF8]/25 to-[#DDF2FF]/60 blur-2xl opacity-80"
                  aria-hidden="true"
                />
                <div className="relative rounded-3xl bg-white p-2.5 border border-[#DDF2FF] shadow-[0_24px_60px_-24px_rgba(33,150,210,0.38)]">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F0F9FF]">
                    <img
                      src={heroPhoto}
                      alt="Lakshan Hettiarachchi — O/L Science Teacher"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="px-3 pt-3.5 pb-1.5 text-center">
                    <p className="text-sm font-bold text-[#183153]">{settings.teacherName}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{settings.tagline}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CLASS PATHWAYS — Physical & Online Zoom */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#2196D2] mb-2">Learning Modes</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#183153] tracking-tight [text-wrap:balance]">
              Structured Physical &amp; Online Science Classes
            </h2>
            <p className="text-[#64748B] mt-3 leading-relaxed">
              Choose in-person classroom instruction or live interactive Zoom sessions in Sinhala medium.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Physical Classes Card */}
            <article className="edu-card rounded-2xl p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-[#183153]">Physical Classes</h3>
                <p className="text-[#64748B] leading-relaxed">
                  Face-to-face theory lessons, unit revisions, practical discussions, and paper classes for Ordinary Level students. Locations and weekly timings are managed through the teacher dashboard.
                </p>
                <p className="text-xs text-[#64748B] pt-1">
                  Grades 6–11 &amp; Paper Class · Sinhala Medium · In-person institutes
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#DDF2FF] flex flex-wrap items-center gap-4">
                <Link
                  to="/physical-classes"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2196D2] hover:text-[#183153] transition-colors"
                >
                  View Physical Classes
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/register?type=physical"
                  className="text-sm font-medium text-[#64748B] hover:text-[#183153] transition-colors"
                >
                  Register now
                </Link>
              </div>
            </article>

            {/* Online Zoom Classes Card */}
            <article className="bg-gradient-to-br from-[#F0F9FF] via-white to-[#DDF2FF]/50 border border-[#DDF2FF] shadow-[0_10px_30px_-14px_rgba(33,150,210,0.2)] rounded-2xl p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-14px_rgba(33,150,210,0.28)]">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2196D2] to-[#38BDF8] text-white flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(33,150,210,0.5)]">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-[#183153]">Online Classes via Zoom</h3>
                <p className="text-[#64748B] leading-relaxed">
                  {settings.onlineOverview}
                </p>
                <p className="text-xs text-[#64748B] pt-1 inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#2196D2]" />
                  Protected Zoom links &amp; lesson recordings for approved students only
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#DDF2FF] flex flex-wrap items-center gap-4">
                <Link
                  to="/online-classes"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2196D2] hover:text-[#183153] transition-colors"
                >
                  Explore Online Classes
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/register?type=online"
                  className="text-sm font-medium text-[#64748B] hover:text-[#183153] transition-colors"
                >
                  Register online
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2B. EXPLORE SCIENCE — Interactive Subject Hub */}
      <section className="relative bg-[#F0F9FF] text-[#183153] border-y border-[#DDF2FF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#2196D2]">
                Interactive Learning · Official NIE O/L Syllabus
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#183153]">
                EXPLORE SCIENCE
              </h2>
              <p className="text-[#64748B] text-sm sm:text-base font-sinhala">
                ජීව විද්‍යාව, රසායන විද්‍යාව සහ භෞතික විද්‍යාව — 10 හා 11 ශ්‍රේණි ඒකක 35ම රූප සටහන්,
                නිර්වචන, පාඩම් සාරාංශ සහ MCQ ප්‍රශ්නාවලි සමඟ.
              </p>
            </div>
            <Link
              to="/explore-science"
              className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0"
            >
              Open Explore Science
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUBJECT_CATALOG.map((subject) => {
              const Icon =
                subject.id === 'biology' ? Dna : subject.id === 'chemistry' ? FlaskConical : Atom;
              return (
                <Link
                  key={subject.id}
                  to={subject.route}
                  className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-xl ${subject.accentBadgeBgClass} text-white flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(33,150,210,0.45)]`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#183153]">{subject.titleEn}</h3>
                      <p className="text-base font-semibold text-[#2196D2] font-sinhala">
                        {subject.titleSi}
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748B] font-sinhala leading-relaxed">
                      {subject.taglineSi}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2196D2] group-hover:translate-x-0.5 transition-transform">
                    Open {subject.titleEn}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE TEACHER — Teacher Photograph 1 */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-[#F0F9FF] border border-[#DDF2FF] p-2 shadow-[0_18px_42px_-20px_rgba(33,150,210,0.28)]">
                <img
                  src={aboutPhoto}
                  alt="Lakshan Hettiarachchi portrait"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full rounded-xl object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#2196D2]">About the Teacher</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#183153] tracking-tight">
                {settings.teacherName}
              </h2>
              <p className="text-sm text-[#64748B] font-medium">
                {settings.qualifications} · {settings.university}
              </p>
              <p className="text-base text-[#183153]/90 leading-relaxed font-sinhala">
                {settings.aboutSinhala}
              </p>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                {settings.aboutEnglish}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  Full Teacher Profile
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OFFICIAL PROMOTIONAL RESOURCES (Advertisements — NOT educational lesson notes) */}
      <section className="bg-[#F0F9FF] border-y border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2196D2] mb-2">Class Announcements &amp; Flyers</p>
              <h2 className="text-3xl font-bold text-[#183153] tracking-tight">
                Official Promotional Advertisements
              </h2>
              <p className="text-[#64748B] mt-2">
                View or download the official class flyers provided for upcoming batches. Protected lesson PDFs and tutes are housed separately inside the Student Portal.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Supplied Class Poster Image */}
            <div className="lg:col-span-5 edu-card rounded-2xl overflow-hidden flex flex-col">
              <div className="bg-white aspect-[4/5] overflow-hidden">
                <img
                  src={posterImage}
                  alt="Science with Lakshan Official Class Poster — Grades 9, 10, 11"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain bg-white"
                />
              </div>
              <div className="p-5 border-t border-[#DDF2FF] flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#183153]">Panhinda Haggalla Class Poster</h3>
                  <p className="text-xs text-[#64748B] mt-0.5">Grades 9, 10 &amp; 11 · Promotional Flyer</p>
                </div>
                <a
                  href={posterImage}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DDF2FF] bg-[#F0F9FF] text-[#183153] hover:bg-[#DDF2FF] transition-colors shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-[#2196D2]" />
                  Save
                </a>
              </div>
            </div>

            {/* Supplied PDF Advertisement Resource */}
            <div className="lg:col-span-7 edu-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      Promotional Resource · PDF Advertisement
                    </p>
                    <h3 className="text-xl font-bold text-[#183153] mt-0.5">
                      ISM Nittambuwa 2027 Class Advertisement (PDF)
                    </h3>
                    <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                      Official printable class flyer covering Ordinary Level Science classes (Grades 6–11) and Grade 11 Paper Class schedules at ISM Nittambuwa. Note: This file is a promotional advertisement and is not classified as lesson notes.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#DDF2FF] pt-5">
                  <h4 className="text-xs font-semibold text-[#2196D2] mb-3">
                    Summary from Official PDF Flyer
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm tabular-nums">
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 6</span>
                      <span className="text-[#64748B]">Sat 7:15 – 9:15 AM</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 7</span>
                      <span className="text-[#64748B]">Sat 9:15 – 11:15 AM</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 8</span>
                      <span className="text-[#64748B]">Sat 11:15 / Fri 5:00</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 9</span>
                      <span className="text-[#64748B]">Tue 3:00 – 5:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 10</span>
                      <span className="text-[#64748B]">Sun 4:00 – 7:00 PM</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#DDF2FF]/70">
                      <span className="text-[#183153] font-medium">Grade 11</span>
                      <span className="text-[#64748B]">Sun 1:00 – 4:00 PM</span>
                    </div>
                    <div className="flex justify-between py-1.5 sm:col-span-2">
                      <span className="text-[#183153] font-medium">Grade 11 Paper Class</span>
                      <span className="text-[#64748B]">Sun 8:30 AM – 12:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#DDF2FF] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPdfOpen(true)}
                  className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" />
                  Preview PDF Advertisement
                </button>
                <a
                  href={promoPdf}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF] transition-colors"
                >
                  <Download className="w-4 h-4 text-[#2196D2]" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEARNING RESOURCES & ANNOUNCEMENTS */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Learning Resources links */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#2196D2] mb-2">Student Library</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#183153] tracking-tight">
                  Learning Resources
                </h2>
              </div>
              <div className="divide-y divide-[#DDF2FF] border-y border-[#DDF2FF]">
                <Link
                  to="/tutes"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 text-[#2196D2]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors">
                        PDF Tutes &amp; Notes
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Protected lesson library for approved students
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2196D2] transition-colors" />
                </Link>

                <Link
                  to="/videos"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] flex items-center justify-center shrink-0">
                      <PlayCircle className="w-5 h-5 text-[#2196D2]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors">
                        Recorded Video Lessons
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Revision &amp; missed-class replays by grade
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2196D2] transition-colors" />
                </Link>

                <Link
                  to="/youtube"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] flex items-center justify-center shrink-0">
                      <ExternalLink className="w-5 h-5 text-[#2196D2]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors">
                        YouTube Videos
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {ytVideos.length > 0
                          ? `${ytVideos.length}+ public lesson video${ytVideos.length > 1 ? 's' : ''}`
                          : 'Public lessons published by the teacher'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2196D2] transition-colors" />
                </Link>
              </div>
            </div>

            {/* Latest Announcements */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#2196D2] mb-2">Updates</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#183153] tracking-tight">
                    Latest Announcements
                  </h2>
                </div>
                <Link
                  to="/announcements"
                  className="text-sm font-semibold text-[#2196D2] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  View all
                </Link>
              </div>

              {announcements.length === 0 ? (
                <div className="border border-[#DDF2FF] rounded-2xl p-8 bg-[#F0F9FF]">
                  <p className="text-sm font-semibold text-[#183153]">
                    No new announcements published yet
                  </p>
                  <p className="text-sm text-[#64748B] mt-1">
                    Official class notices, exam reminders, and schedule updates published through the Admin Dashboard will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#DDF2FF] border-y border-[#DDF2FF]">
                  {announcements.map((item) => (
                    <article key={item.id} className="py-5 space-y-1.5">
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {item.category} · {item.grade} · {item.publishedAt}
                      </p>
                      <h3 className="text-base font-bold text-[#183153]">{item.title}</h3>
                      <p className="text-sm text-[#64748B] line-clamp-2 font-sinhala">
                        {item.body}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT BAND */}
      <section className="bg-gradient-to-r from-[#F0F9FF] via-[#DDF2FF]/75 to-[#F0F9FF] border-t border-[#DDF2FF] text-[#183153]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#183153]">
              Need help choosing a class?
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Reach out directly on WhatsApp or register online to start your O/L Science studies with Lakshan Hettiarachchi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {settings.whatsappNumber}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F0F9FF] text-[#183153] border border-[#DDF2FF] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>

      <PdfAdModal
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        title="ISM Nittambuwa 2027 Class Advertisement"
        subtitle="Promotional Class Flyer (PDF) — Not lesson notes"
        pdfUrl={promoPdf}
      />
    </div>
  );
}
