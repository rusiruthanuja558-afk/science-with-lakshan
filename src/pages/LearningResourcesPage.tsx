import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  PlayCircle,
  Users,
  Video,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLIENT_ASSETS } from '../types/platform';
import { sanitizeSafeUrl } from '../utils/validation';
import { PdfAdModal } from '../components/PdfAdModal';
import { ScienceBackground } from '../components/ScienceBackground';

const RESOURCE_CARDS = [
  {
    title: 'PDF Tutes & Lesson Notes',
    subtitle: 'Study Library',
    description:
      'Access official lesson PDFs, revision sheets, and paper discussions organized by grade and syllabus topic.',
    to: '/tutes',
    actionLabel: 'Open Tutes',
    icon: FileText,
  },
  {
    title: 'Recorded Video Lessons',
    subtitle: 'Revision Replays',
    description:
      'Information about recorded Science lesson replays arranged by grade and unit for enrolled students.',
    to: '/videos',
    actionLabel: 'View Videos',
    icon: PlayCircle,
  },
  {
    title: 'YouTube Video Library',
    subtitle: 'Free Public Lessons',
    description:
      'Watch public Sinhala medium Science lesson videos published on YouTube by Lakshan Hettiarachchi.',
    to: '/youtube',
    actionLabel: 'Watch on YouTube',
    icon: ExternalLink,
  },
  {
    title: 'Class Timetable',
    subtitle: 'Weekly Schedule',
    description:
      'Check verified weekly schedules for Grades 6–11 and Grade 11 Paper Class across physical and online batches.',
    to: '/timetable',
    actionLabel: 'View Timetable',
    icon: Calendar,
  },
  {
    title: 'Physical Classes',
    subtitle: 'In-Person Institutes',
    description:
      'Details for classroom theory, unit revisions, and paper discussions at Panhinda Haggalla and ISM Nittambuwa.',
    to: '/physical-classes',
    actionLabel: 'View Physical',
    icon: Users,
  },
  {
    title: 'Online Classes (Zoom)',
    subtitle: 'Live Interactive Learning',
    description:
      'Join live Sinhala medium O/L Science batches from anywhere in Sri Lanka with structured guidance.',
    to: '/online-classes',
    actionLabel: 'View Online',
    icon: Video,
  },
  {
    title: 'Class Announcements',
    subtitle: 'Notices & Exam Updates',
    description:
      'Stay updated with official batch announcements, schedule changes, and examination reminders.',
    to: '/announcements',
    actionLabel: 'Read Notices',
    icon: Bell,
  },
  {
    title: 'Explore Science Hub',
    subtitle: 'Diagrams & MCQ Quizzes',
    description:
      'Study Biology, Chemistry, and Physics with labeled SVG diagrams, definitions, quizzes, and exam prep guides.',
    to: '/explore-science',
    actionLabel: 'Explore Science',
    icon: BookOpen,
  },
];

export function LearningResourcesPage() {
  const { settings } = useAuth();
  const [pdfOpen, setPdfOpen] = useState(false);

  const posterImage = sanitizeSafeUrl(settings.promoPosterUrl) || CLIENT_ASSETS.classPosterImage;
  const promoPdf = sanitizeSafeUrl(settings.promoPdfUrl) || CLIENT_ASSETS.classAdPdf;

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 border-b border-[#DDF2FF] overflow-hidden">
        <ScienceBackground />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#2196D2]">
            All Study Materials &amp; Schedules
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183153] tracking-tight">
            Learning Resources
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl leading-relaxed">
            Find every Science with Lakshan resource in one organized hub — from public YouTube lessons and PDF flyers to class timetables, announcements, and syllabus quizzes.
          </p>
        </div>
      </section>

      {/* Main Resources Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {RESOURCE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.to}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#2196D2]">{card.subtitle}</p>
                    <h2 className="text-base font-bold text-[#183153] mt-0.5">{card.title}</h2>
                  </div>
                  <p className="text-sm text-[#64748B] leading-relaxed">{card.description}</p>
                </div>

                <Link
                  to={card.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2196D2] group-hover:translate-x-0.5 transition-transform"
                >
                  {card.actionLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Official Promotional Flyers Section */}
      <section className="bg-[#F0F9FF] border-y border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#2196D2]">Official Flyers</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183153] tracking-tight">
              Class Posters &amp; Promotional PDF
            </h2>
            <p className="text-sm text-[#64748B]">
              Download official class advertisements for upcoming batches. These flyers are promotional materials and are separate from lesson notes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 edu-card rounded-2xl overflow-hidden flex flex-col">
              <div className="bg-white aspect-[4/5] max-h-[380px] overflow-hidden">
                <img
                  src={posterImage}
                  alt="Science with Lakshan Official Class Poster"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain bg-white"
                />
              </div>
              <div className="p-5 border-t border-[#DDF2FF] flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#183153]">Panhinda Haggalla Poster</h3>
                  <p className="text-xs text-[#64748B]">Grades 9, 10 &amp; 11</p>
                </div>
                <a
                  href={posterImage}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF] text-xs font-semibold text-[#183153] hover:bg-[#DDF2FF]"
                >
                  <Download className="w-3.5 h-3.5 text-[#2196D2]" />
                  Save
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 edu-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#183153]">
                  ISM Nittambuwa 2027 Class Advertisement (PDF)
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Official printable class schedule covering Ordinary Level Science classes (Grades 6–11) and Grade 11 Paper Class sessions at ISM Nittambuwa.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DDF2FF]">
                <button
                  type="button"
                  onClick={() => setPdfOpen(true)}
                  className="btn-blue-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" />
                  Preview PDF Flyer
                </button>
                <a
                  href={promoPdf}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
                >
                  <Download className="w-4 h-4 text-[#2196D2]" />
                  Download PDF
                </a>
              </div>
            </div>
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
