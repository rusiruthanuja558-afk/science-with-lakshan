import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calendar,
  Compass,
  Dna,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  FolderOpen,
  Lock,
  MessageCircle,
  PlayCircle,
  Search,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchAnnouncements,
  fetchExploreLessons,
  fetchYoutubeVideos,
} from '../lib/firestoreService';
import {
  Announcement,
  CLIENT_ASSETS,
  ExploreLesson,
  ScienceSubject,
  YoutubeVideo,
} from '../types/platform';
import { OL_SYLLABUS_LESSONS, SUBJECT_CATALOG } from '../data/olScienceSyllabus';
import { mergeBaselineAndCustomLessons } from '../utils/quizLogic';
import { searchPlatformContent } from '../utils/siteSearch';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';
import { BrandLogo } from '../components/BrandLogo';
import { PdfAdModal } from '../components/PdfAdModal';
import { ScienceBackground } from '../components/ScienceBackground';

const SUBJECT_ICONS: Record<ScienceSubject, React.ComponentType<{ className?: string }>> = {
  biology: Dna,
  chemistry: FlaskConical,
  physics: Atom,
};

const FEATURED_LESSON_IDS = [
  'bio-g10-u06',
  'bio-g11-u02',
  'chem-g10-u03',
  'chem-g10-u10',
  'phy-g10-u02',
  'phy-g10-u04',
];

const QUICK_ACCESS_ITEMS = [
  {
    title: 'Science Lessons',
    subtitle: '35 Official O/L Units',
    to: '/lessons',
    icon: BookOpen,
  },
  {
    title: 'Science Topics',
    subtitle: 'Bio, Chem & Physics',
    to: '/explore-science',
    icon: Compass,
  },
  {
    title: 'Learning Resources',
    subtitle: 'Tutes, Videos & Flyers',
    to: '/resources',
    icon: FolderOpen,
  },
  {
    title: 'Class Timetable',
    subtitle: 'Weekly Class Schedule',
    to: '/timetable',
    icon: Calendar,
  },
];

export function HomePage() {
  const { settings, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [ytVideos, setYtVideos] = useState<YoutubeVideo[]>([]);
  const [remoteLessons, setRemoteLessons] = useState<ExploreLesson[]>([]);
  const [pdfOpen, setPdfOpen] = useState(false);

  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    void fetchAnnouncements()
      .then((rows) => setAnnouncements(rows.slice(0, 3)))
      .catch(() => setAnnouncements([]));
    void fetchYoutubeVideos()
      .then((rows) => setYtVideos(rows.slice(0, 3)))
      .catch(() => setYtVideos([]));
    void fetchExploreLessons()
      .then(setRemoteLessons)
      .catch(() => setRemoteLessons([]));
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const mergedLessons = useMemo(
    () => mergeBaselineAndCustomLessons(OL_SYLLABUS_LESSONS, remoteLessons),
    [remoteLessons]
  );

  const featuredLessons = useMemo(() => {
    const byId = new Map(mergedLessons.map((l) => [l.id, l]));
    const picked = FEATURED_LESSON_IDS.map((id) => byId.get(id)).filter(
      (l): l is ExploreLesson => Boolean(l)
    );
    return picked.length >= 6 ? picked : mergedLessons.filter((l) => l.isExamFocus).slice(0, 6);
  }, [mergedLessons]);

  const instantResults = useMemo(
    () =>
      searchPlatformContent(
        heroQuery,
        {
          lessons: mergedLessons,
          announcements,
          youtubeVideos: ytVideos,
        },
        { limit: 7 }
      ),
    [heroQuery, mergedLessons, announcements, ytVideos]
  );

  const heroPhoto = sanitizeSafeUrl(settings.heroPhotoUrl) || CLIENT_ASSETS.teacherHeroPhoto;
  const aboutPhoto = sanitizeSafeUrl(settings.aboutPhotoUrl) || CLIENT_ASSETS.teacherAboutPhoto;
  const posterImage = sanitizeSafeUrl(settings.promoPosterUrl) || CLIENT_ASSETS.classPosterImage;
  const promoPdf = sanitizeSafeUrl(settings.promoPdfUrl) || CLIENT_ASSETS.classAdPdf;
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like to inquire about O/L Science classes.'
  );

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (instantResults.length > 0) {
      setSearchFocused(false);
      navigate(instantResults[0].to);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — Welcoming White + Light Blue with Search Bar & Teacher Portrait */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/70 text-[#183153] border-b border-[#DDF2FF]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <ScienceBackground />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left content column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3.5">
                <BrandLogo size="lg" />
                <div className="text-sm text-[#2196D2] font-semibold leading-snug">
                  <p>{settings.subject}</p>
                  <p className="text-[#64748B] font-normal">{settings.medium}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h1 className="text-[clamp(2.15rem,4.4vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-[#183153]">
                  {settings.siteName}
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-[#2196D2] font-sinhala">
                  සාමාන්‍ය පෙළ විද්‍යාව — සිංහල මාධ්‍ය ඉගෙනුම් මධ්‍යස්ථානය
                </p>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-xl">
                  Learn Ordinary Level Science clearly with{' '}
                  <strong className="text-[#183153] font-semibold">{settings.teacherName}</strong>{' '}
                  ({settings.qualifications}, {settings.university}). Explore verified syllabus lessons, diagrams, quizzes, and class schedules.
                </p>
              </div>

              {/* Working Inline Search Bar */}
              <div ref={searchContainerRef} className="relative max-w-xl z-20">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="edu-glass rounded-2xl p-1.5 flex items-center gap-2 shadow-[0_12px_32px_-16px_rgba(33,150,210,0.3)] focus-within:border-[#2196D2] focus-within:ring-2 focus-within:ring-[#2196D2]/25 transition-shadow"
                >
                  <Search className="w-5 h-5 text-[#2196D2] ml-3 shrink-0" />
                  <input
                    type="search"
                    value={heroQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setSearchFocused(true);
                    }}
                    placeholder="Search lessons, Sinhala topics, or resources..."
                    aria-label="Search Science lessons and topics"
                    className="flex-1 bg-transparent py-2.5 px-1 text-sm sm:text-base text-[#183153] placeholder:text-[#64748B] focus:outline-none focus-visible:outline-none min-w-0"
                  />
                  {heroQuery && (
                    <button
                      type="button"
                      onClick={() => setHeroQuery('')}
                      aria-label="Clear search"
                      className="p-2 text-[#64748B] hover:text-[#183153]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="btn-blue-gradient px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {/* Instant Search Dropdown */}
                {searchFocused && heroQuery.trim().length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Search suggestions"
                    className="absolute left-0 right-0 mt-2 bg-white border border-[#DDF2FF] rounded-2xl shadow-[0_22px_50px_-18px_rgba(24,49,83,0.22)] overflow-hidden max-h-80 overflow-y-auto"
                  >
                    {instantResults.length === 0 ? (
                      <div className="p-5 text-center text-sm text-[#64748B]">
                        No matches for “{heroQuery}”. Try “Photosynthesis”, “Motion”, or “Timetable”.
                      </div>
                    ) : (
                      <ul className="divide-y divide-[#DDF2FF]">
                        {instantResults.map((item) => {
                          const Icon =
                            item.subject ? SUBJECT_ICONS[item.subject] : item.category === 'resource' ? FileText : Compass;
                          return (
                            <li key={item.id}>
                              <Link
                                to={item.to}
                                onClick={() => setSearchFocused(false)}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-[#F0F9FF] transition-colors"
                              >
                                <div className="w-9 h-9 rounded-lg bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[11px] font-semibold text-[#2196D2]">
                                    {item.badgeText || item.categoryLabel}
                                  </p>
                                  <p className="text-sm font-bold text-[#183153] truncate">
                                    {item.title}
                                    {item.subtitle ? (
                                      <span className="font-sinhala font-medium text-[#64748B] ml-1.5">
                                        — {item.subtitle}
                                      </span>
                                    ) : null}
                                  </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#2196D2] shrink-0" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Clear Primary & Secondary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/lessons"
                  className="btn-blue-gradient inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap"
                >
                  Explore Lessons
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={
                    isAdmin
                      ? '/admin'
                      : settings.studentLoginEnabled && user
                      ? '/student'
                      : '/register'
                  }
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white hover:bg-[#F0F9FF] text-[#183153] border border-[#DDF2FF] shadow-[0_6px_18px_-10px_rgba(33,150,210,0.28)] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {isAdmin
                    ? 'Admin Portal'
                    : settings.studentLoginEnabled && user
                    ? 'Student Portal'
                    : 'Register for Classes'}
                </Link>
              </div>
            </motion.div>

            {/* Right portrait column — Teacher Photograph 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[390px]">
                <div
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2196D2]/20 via-[#38BDF8]/25 to-[#DDF2FF]/70 blur-2xl opacity-80"
                  aria-hidden="true"
                />
                <div className="relative edu-glass rounded-3xl p-2.5 shadow-[0_24px_60px_-24px_rgba(33,150,210,0.38)]">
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

      {/* 2. QUICK ACCESS STRIP — Find any section in one click */}
      <section className="bg-white border-b border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ACCESS_ITEMS.map(({ title, subtitle, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="edu-card rounded-2xl p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0 group-hover:bg-[#DDF2FF]/70 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors truncate">
                    {title}
                  </p>
                  <p className="text-xs text-[#64748B] truncate">{subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#2196D2] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED LESSONS — Real verified NIE syllabus cards */}
      <section className="bg-[#F0F9FF] border-b border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#2196D2]">
                Featured Lessons · Official NIE O/L Syllabus
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#183153] tracking-tight">
                Start Learning Key Science Units
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] font-sinhala">
                විභාගයට වැදගත් ජීව, රසායන හා භෞතික විද්‍යා පාඩම් කෙලින්ම විවෘත කර අධ්‍යයනය කරන්න.
              </p>
            </div>
            <Link
              to="/lessons"
              className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0"
            >
              View All {mergedLessons.length} Lessons
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {featuredLessons.map((lesson, idx) => {
              const Icon = SUBJECT_ICONS[lesson.subject];
              const subMeta = SUBJECT_CATALOG.find((s) => s.id === lesson.subject)!;
              return (
                <motion.article
                  key={lesson.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-[#64748B] tabular-nums text-right leading-snug">
                        {subMeta.titleEn} · {lesson.grade}
                        <span className="block text-[#2196D2]">
                          Unit {String(lesson.unitNumber).padStart(2, '0')}
                        </span>
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors leading-snug">
                        {lesson.titleEn}
                      </h3>
                      <p className="text-sm font-semibold text-[#2196D2] font-sinhala mt-0.5">
                        {lesson.titleSi}
                      </p>
                    </div>
                    <p className="text-sm text-[#64748B] font-sinhala leading-relaxed line-clamp-3">
                      {lesson.summarySi}
                    </p>
                  </div>

                  <Link
                    to={`/explore-science/${lesson.subject}?lesson=${encodeURIComponent(lesson.id)}`}
                    className="btn-blue-gradient inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold w-full"
                  >
                    View Lesson
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SCIENCE TOPICS — Biology, Chemistry, Physics */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#2196D2]">Science Topics</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#183153] tracking-tight">
                Biology, Chemistry &amp; Physics
              </h2>
              <p className="text-[#64748B] text-sm sm:text-base font-sinhala">
                ජීව විද්‍යාව, රසායන විද්‍යාව සහ භෞතික විද්‍යාව — රූප සටහන්, නිර්වචන සහ MCQ ප්‍රශ්නාවලි සමඟ.
              </p>
            </div>
            <Link
              to="/explore-science"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2196D2] hover:text-[#183153] transition-colors whitespace-nowrap"
            >
              Open Explore Science
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUBJECT_CATALOG.map((subject, idx) => {
              const Icon = SUBJECT_ICONS[subject.id];
              const unitCount = mergedLessons.filter((l) => l.subject === subject.id).length;
              return (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={subject.route}
                    className="edu-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5 group"
                  >
                    <div className="space-y-3.5">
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
                      <p className="text-sm text-[#64748B] font-sinhala leading-relaxed">
                        {subject.taglineSi}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#DDF2FF] flex items-center justify-between text-sm">
                      <span className="text-xs text-[#64748B] tabular-nums">{unitCount} Units</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2196D2] group-hover:translate-x-0.5 transition-transform">
                        Open {subject.titleEn}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CLASS PATHWAYS — Physical & Online Zoom */}
      <section className="bg-[#F0F9FF] border-y border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#2196D2] mb-2">Learning Modes</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#183153] tracking-tight">
              Structured Physical &amp; Online Science Classes
            </h2>
            <p className="text-[#64748B] mt-3 leading-relaxed">
              Choose in-person classroom instruction or live interactive Zoom sessions in Sinhala medium.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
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

            <article className="edu-card rounded-2xl p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2196D2] to-[#38BDF8] text-white flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(33,150,210,0.5)]">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-[#183153]">Online Classes via Zoom</h3>
                <p className="text-[#64748B] leading-relaxed">{settings.onlineOverview}</p>
                <p className="text-xs text-[#64748B] pt-1 inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#2196D2]" />
                  {settings.studentLoginEnabled
                    ? 'Protected Zoom links & lesson recordings for approved students only'
                    : 'Zoom links & lesson notes shared directly with enrolled students'}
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

      {/* 6. ABOUT THE TEACHER — Teacher Photograph 1 */}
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
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  Full Teacher Profile
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/timetable"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F0F9FF] border border-[#DDF2FF] text-[#183153] text-sm font-semibold transition-colors"
                >
                  View Timetable
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OFFICIAL PROMOTIONAL RESOURCES (Advertisements — NOT educational lesson notes) */}
      <section className="bg-[#F0F9FF] border-y border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#2196D2] mb-2">Class Announcements &amp; Flyers</p>
            <h2 className="text-3xl font-bold text-[#183153] tracking-tight">
              Official Promotional Advertisements
            </h2>
            <p className="text-[#64748B] mt-2">
              {settings.studentLoginEnabled
                ? 'View or download the official class flyers provided for upcoming batches. Protected lesson PDFs and tutes are housed separately inside the Student Portal.'
                : 'View or download the official class flyers provided for upcoming batches. Contact the teacher or register directly to receive lesson notes and PDFs.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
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

      {/* 8. LEARNING RESOURCES & ANNOUNCEMENTS */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#2196D2] mb-2">Student Library</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#183153] tracking-tight">
                    Learning Resources
                  </h2>
                </div>
                <Link
                  to="/resources"
                  className="text-sm font-semibold text-[#2196D2] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  View hub
                </Link>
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
                        {settings.studentLoginEnabled
                          ? 'Protected lesson library for approved students'
                          : 'Shared directly with enrolled students by the teacher'}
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

      {/* 9. CONTACT BAND */}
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
