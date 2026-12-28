import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Lock,
  MessageCircle,
  PlayCircle,
  Users,
  Video,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchAnnouncements, fetchYoutubeVideos } from '../lib/firestoreService';
import { Announcement, CLIENT_ASSETS, YoutubeVideo } from '../types/platform';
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
      {/* 1. HERO SECTION — Deep Navy with subtle animated science visuals & Teacher Photo 2 */}
      <section className="relative bg-[#071429] text-white overflow-hidden">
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
                <div className="text-sm text-cyan-300 font-medium leading-snug">
                  <p>{settings.subject}</p>
                  <p className="text-slate-300 font-normal">{settings.medium}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h1 className="text-[clamp(2.25rem,4.5vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-white">
                  {settings.siteName}
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-cyan-200 font-sinhala tracking-wide">
                  සාමාන්‍ය පෙළ විද්‍යාව — සිංහල මාධ්‍ය පන්ති
                </p>
              </div>

              <div className="space-y-1.5 border-t border-white/15 pt-5 max-w-xl">
                <p className="text-base sm:text-lg font-semibold text-white">
                  {settings.teacherName}
                </p>
                <p className="text-sm text-slate-300">{settings.qualifications}</p>
                <p className="text-sm text-slate-400">{settings.university}</p>
              </div>

              {/* Primary + secondary CTA buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-[#071429] text-sm font-bold transition-colors whitespace-nowrap"
                >
                  Register for Classes
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={user ? '/student' : '/login'}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {user ? 'Go to Dashboard' : 'Student Login'}
                </Link>
              </div>

              {/* Quiet secondary links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-slate-300">
                <Link
                  to="/tutes"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-cyan-300"
                >
                  <BookOpen className="w-4 h-4" />
                  Explore Lessons
                </Link>
                <Link
                  to="/online-classes"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-cyan-300"
                >
                  <Video className="w-4 h-4" />
                  Online Classes
                </Link>
                <Link
                  to="/timetable"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-cyan-300"
                >
                  <Calendar className="w-4 h-4" />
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
                  className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#1D4ED8]/40 via-cyan-400/20 to-[#E5A93B]/30 blur-xl opacity-70"
                  aria-hidden="true"
                />
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-800 border border-white/15 shadow-2xl">
                  <img
                    src={heroPhoto}
                    alt="Lakshan Hettiarachchi — O/L Science Teacher"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050E1D]/90 via-[#050E1D]/40 to-transparent px-5 pt-14 pb-5">
                    <p className="text-sm font-bold text-white">{settings.teacherName}</p>
                    <p className="text-xs text-slate-300 mt-0.5">{settings.tagline}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CLASS PATHWAYS — Physical & Online Zoom */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#1D4ED8] mb-2">Learning Modes</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#071429] tracking-tight">
            Structured Physical &amp; Online Science Classes
          </h2>
          <p className="text-slate-600 mt-3 leading-relaxed">
            Choose in-person classroom instruction or live interactive Zoom sessions in Sinhala medium.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Physical Classes Card */}
          <article className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between transition-colors hover:border-[#1D4ED8]/40">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-lg bg-[#071429] text-cyan-300 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-[#071429]">Physical Classes</h3>
              <p className="text-slate-600 leading-relaxed">
                Face-to-face theory lessons, unit revisions, practical discussions, and paper classes for Ordinary Level students. Locations and weekly timings are managed through the teacher dashboard.
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Grades 6–11 &amp; Paper Class · Sinhala Medium · In-person institutes
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
              <Link
                to="/physical-classes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
              >
                View Physical Classes
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register?type=physical"
                className="text-sm font-medium text-slate-600 hover:text-[#071429] transition-colors"
              >
                Register now
              </Link>
            </div>
          </article>

          {/* Online Zoom Classes Card */}
          <article className="bg-[#071429] text-white border border-[#13315C] rounded-xl p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-lg bg-cyan-400/15 text-cyan-300 flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white">Online Classes via Zoom</h3>
              <p className="text-slate-300 leading-relaxed">
                {settings.onlineOverview}
              </p>
              <p className="text-xs text-slate-400 pt-1 inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-300" />
                Protected Zoom links &amp; lesson recordings for approved students only
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <Link
                to="/online-classes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                Explore Online Classes
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register?type=online"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Register online
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3. ABOUT THE TEACHER — Teacher Photograph 1 */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={aboutPhoto}
                  alt="Lakshan Hettiarachchi portrait"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#1D4ED8]">About the Teacher</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071429] tracking-tight">
                {settings.teacherName}
              </h2>
              <p className="text-sm text-slate-500">
                {settings.qualifications} · {settings.university}
              </p>
              <p className="text-base text-slate-700 leading-relaxed font-sinhala">
                {settings.aboutSinhala}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {settings.aboutEnglish}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#071429] text-white text-sm font-semibold hover:bg-[#13315C] transition-colors"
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-2">Class Announcements &amp; Flyers</p>
            <h2 className="text-3xl font-bold text-[#071429] tracking-tight">
              Official Promotional Advertisements
            </h2>
            <p className="text-slate-600 mt-2">
              View or download the official class flyers provided for upcoming batches. Protected lesson PDFs and tutes are housed separately inside the Student Portal.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Supplied Class Poster Image */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <div className="bg-slate-100 aspect-[4/5] overflow-hidden">
              <img
                src={posterImage}
                alt="Science with Lakshan Official Class Poster — Grades 9, 10, 11"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-contain bg-white"
              />
            </div>
            <div className="p-5 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#071429]">Panhinda Haggalla Class Poster</h3>
                <p className="text-xs text-slate-500 mt-0.5">Grades 9, 10 &amp; 11 · Promotional Flyer</p>
              </div>
              <a
                href={posterImage}
                download
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 text-[#071429] hover:bg-slate-50 transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Save
              </a>
            </div>
          </div>

          {/* Supplied PDF Advertisement Resource */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Promotional Resource · PDF Advertisement
                  </p>
                  <h3 className="text-xl font-bold text-[#071429] mt-0.5">
                    ISM Nittambuwa 2027 Class Advertisement (PDF)
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Official printable class flyer covering Ordinary Level Science classes (Grades 6–11) and Grade 11 Paper Class schedules at ISM Nittambuwa. Note: This file is a promotional advertisement and is not classified as lesson notes.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="text-xs font-semibold text-slate-500 mb-3">
                  Summary from Official PDF Flyer
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm tabular-nums">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 6</span>
                    <span className="text-slate-500">Sat 7:15 – 9:15 AM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 7</span>
                    <span className="text-slate-500">Sat 9:15 – 11:15 AM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 8</span>
                    <span className="text-slate-500">Sat 11:15 / Fri 5:00</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 9</span>
                    <span className="text-slate-500">Tue 3:00 – 5:30 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 10</span>
                    <span className="text-slate-500">Sun 4:00 – 7:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-700 font-medium">Grade 11</span>
                    <span className="text-slate-500">Sun 1:00 – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 sm:col-span-2">
                    <span className="text-slate-700 font-medium">Grade 11 Paper Class</span>
                    <span className="text-slate-500">Sun 8:30 AM – 12:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#071429] text-white text-sm font-semibold hover:bg-[#13315C] transition-colors"
              >
                <FileText className="w-4 h-4" />
                Preview PDF Advertisement
              </button>
              <a
                href={promoPdf}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-[#071429] text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEARNING RESOURCES & ANNOUNCEMENTS */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Learning Resources links */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#1D4ED8] mb-2">Student Library</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#071429] tracking-tight">
                  Learning Resources
                </h2>
              </div>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                <Link
                  to="/tutes"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <BookOpen className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-[#071429] group-hover:text-[#1D4ED8] transition-colors">
                        PDF Tutes &amp; Notes
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Protected lesson library for approved students
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors" />
                </Link>

                <Link
                  to="/videos"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <PlayCircle className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-[#071429] group-hover:text-[#1D4ED8] transition-colors">
                        Recorded Video Lessons
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Revision &amp; missed-class replays by grade
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors" />
                </Link>

                <Link
                  to="/youtube"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <ExternalLink className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-[#071429] group-hover:text-[#1D4ED8] transition-colors">
                        YouTube Videos
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {ytVideos.length > 0
                          ? `${ytVideos.length}+ public lesson video${ytVideos.length > 1 ? 's' : ''}`
                          : 'Public lessons published by the teacher'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors" />
                </Link>
              </div>
            </div>

            {/* Latest Announcements */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#1D4ED8] mb-2">Updates</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#071429] tracking-tight">
                    Latest Announcements
                  </h2>
                </div>
                <Link
                  to="/announcements"
                  className="text-sm font-semibold text-[#1D4ED8] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  View all
                </Link>
              </div>

              {announcements.length === 0 ? (
                <div className="border border-slate-200 rounded-xl p-8 bg-[#F4F7FB]">
                  <p className="text-sm font-semibold text-[#071429]">
                    No new announcements published yet
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Official class notices, exam reminders, and schedule updates published through the Admin Dashboard will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {announcements.map((item) => (
                    <article key={item.id} className="py-5 space-y-1.5">
                      <p className="text-xs text-slate-500 tabular-nums">
                        {item.category} · {item.grade} · {item.publishedAt}
                      </p>
                      <h3 className="text-base font-bold text-[#071429]">{item.title}</h3>
                      <p className="text-sm text-slate-600 line-clamp-2 font-sinhala">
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
      <section className="bg-[#071429] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Need help choosing a class?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Reach out directly on WhatsApp or register online to start your O/L Science studies with Lakshan Hettiarachchi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {settings.whatsappNumber}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-semibold transition-colors whitespace-nowrap"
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
