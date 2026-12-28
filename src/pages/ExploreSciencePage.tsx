import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Atom, BookOpen, ClipboardCheck, Dna, FlaskConical, Image as ImageIcon } from 'lucide-react';
import {
  OL_STARTER_QUESTIONS,
  OL_SYLLABUS_LESSONS,
  SUBJECT_CATALOG,
} from '../data/olScienceSyllabus';
import { fetchExploreLessons, fetchExploreQuestions } from '../lib/firestoreService';
import { ExploreLesson, ExploreQuestion, ScienceSubject } from '../types/platform';
import {
  extractSyllabusCounts,
  mergeBaselineAndCustomLessons,
  mergeBaselineAndCustomQuestions,
} from '../utils/quizLogic';
import { BUILT_IN_DIAGRAMS } from '../components/explore/ScienceDiagrams';
import { ScienceBackground } from '../components/ScienceBackground';

const SUBJECT_ICONS: Record<ScienceSubject, React.ComponentType<{ className?: string }>> = {
  biology: Dna,
  chemistry: FlaskConical,
  physics: Atom,
};

export function ExploreSciencePage() {
  const [remoteLessons, setRemoteLessons] = useState<ExploreLesson[]>([]);
  const [remoteQuestions, setRemoteQuestions] = useState<ExploreQuestion[]>([]);

  useEffect(() => {
    void fetchExploreLessons()
      .then((rows) => setRemoteLessons(rows))
      .catch(() => setRemoteLessons([]));
    void fetchExploreQuestions()
      .then((rows) => setRemoteQuestions(rows))
      .catch(() => setRemoteQuestions([]));
  }, []);

  const mergedLessons = useMemo(
    () => mergeBaselineAndCustomLessons(OL_SYLLABUS_LESSONS, remoteLessons),
    [remoteLessons]
  );

  const mergedQuestions = useMemo(
    () => mergeBaselineAndCustomQuestions(OL_STARTER_QUESTIONS, remoteQuestions),
    [remoteQuestions]
  );

  const counts = useMemo(() => extractSyllabusCounts(mergedLessons), [mergedLessons]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 text-[#183153] overflow-hidden border-b border-[#DDF2FF]">
        <ScienceBackground />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#2196D2] tracking-wide">
              SCIENCE WITH LAKSHAN · Interactive Learning Hub
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#183153]">
              EXPLORE SCIENCE
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-[#2196D2] font-sinhala">
              ශ්‍රී ලංකා සාමාන්‍ය පෙළ විද්‍යාව — 10 හා 11 ශ්‍රේණි නිල විෂය නිර්දේශය
            </p>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-sinhala">
              ජාතික අධ්‍යාපන ආයතනයේ (NIE) වත්මන් සාමාන්‍ය පෙළ විද්‍යාව විෂය නිර්දේශයට අනුකූලව
              ජීව විද්‍යාව, රසායන විද්‍යාව සහ භෞතික විද්‍යාව යන විෂය ක්ෂේත්‍ර තුනම සිංහල මාධ්‍යයෙන්
              පැහැදිලි රූප සටහන්, නිර්වචන, පාඩම් සාරාංශ සහ අන්තර්ක්‍රියාකාරී MCQ ප්‍රශ්නාවලි සමඟ
              අධ්‍යයනය කරන්න.
            </p>
          </motion.div>

          <div className="pt-5 border-t border-[#DDF2FF] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl tabular-nums">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#183153]">{counts.total}</p>
              <p className="text-xs text-[#64748B]">Official O/L Units</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#2196D2]">{counts.grade10}</p>
              <p className="text-xs text-[#64748B]">Grade 10 Units</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#2196D2]">{counts.grade11}</p>
              <p className="text-xs text-[#64748B]">Grade 11 Units</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#183153]">
                {mergedQuestions.filter((q) => q.questionType === 'mcq').length}
              </p>
              <p className="text-xs text-[#64748B]">MCQ Quiz Items</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Subject Portals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#2196D2] mb-2">Choose a Subject Branch</p>
          <h2 className="text-3xl font-bold text-[#183153] tracking-tight">
            Biology, Chemistry &amp; Physics
          </h2>
          <p className="text-[#64748B] mt-2 text-sm sm:text-base">
            Each subject opens a dedicated Sinhala medium study workspace with lessons, diagrams, definitions, practice questions, MCQ quizzes, and O/L exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SUBJECT_CATALOG.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.id];
            const stats = counts.bySubject[subject.id];
            const mcqCount = mergedQuestions.filter(
              (q) => q.subject === subject.id && q.questionType === 'mcq'
            ).length;
            const diagramCount = BUILT_IN_DIAGRAMS.filter((d) => d.subject === subject.id).length;

            return (
              <article
                key={subject.id}
                className="edu-card rounded-2xl p-7 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${subject.accentLightClass} ${subject.accentTextClass} border border-[#DDF2FF] flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#183153]">{subject.titleEn}</h3>
                    <p className="text-lg font-bold font-sinhala mt-0.5 text-[#2196D2]">
                      {subject.titleSi}
                    </p>
                  </div>
                  <p className="text-sm text-[#64748B] font-sinhala leading-relaxed">
                    {subject.overviewSi}
                  </p>
                  <p className="text-xs text-[#64748B] pt-2 border-t border-[#DDF2FF] tabular-nums">
                    G10: {stats.grade10} · G11: {stats.grade11} · {mcqCount} MCQs · {diagramCount}{' '}
                    Diagrams
                  </p>
                </div>

                <div className="pt-6 mt-4">
                  <Link
                    to={subject.route}
                    className="btn-blue-gradient inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    Explore {subject.titleEn}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* What's Inside Each Subject */}
      <section className="bg-[#F0F9FF] border-y border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#DDF2FF] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#2196D2]" />
              </div>
              <h3 className="text-base font-bold text-[#183153]">
                Sinhala Explanations &amp; Definitions
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Every official NIE Grade 10 and Grade 11 unit includes concise Sinhala summaries, clear explanations, and key exam definitions.
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#DDF2FF] flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-[#2196D2]" />
              </div>
              <h3 className="text-base font-bold text-[#183153]">
                Scientific Diagrams &amp; Teacher Resources
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Labeled Biology, Chemistry, and Physics illustrations alongside slots for teacher-uploaded diagrams, videos, and PDF study materials.
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#DDF2FF] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-[#2196D2]" />
              </div>
              <h3 className="text-base font-bold text-[#183153]">
                Interactive MCQ Quizzes &amp; Exam Prep
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Instant score evaluation with Sinhala explanations, structured practice questions with answer guides, and O/L key formulas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 35-Unit NIE Syllabus Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#2196D2] mb-1">Official Curriculum Map</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#183153] tracking-tight">
            Sri Lankan O/L Science Syllabus Directory (35 Units)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(['Grade 10', 'Grade 11'] as const).map((grade) => {
            const items = mergedLessons
              .filter((l) => l.grade === grade)
              .sort((a, b) => a.unitNumber - b.unitNumber);
            return (
              <div key={grade} className="edu-card rounded-2xl overflow-hidden">
                <div className="px-6 py-4 bg-gradient-to-r from-[#2196D2] to-[#38BDF8] text-white flex items-center justify-between">
                  <h3 className="text-base font-bold">{grade} Science</h3>
                  <span className="text-xs text-white/90 font-medium tabular-nums">{items.length} Units</span>
                </div>
                <ul className="divide-y divide-[#DDF2FF] text-sm">
                  {items.map((unit) => {
                    const subMeta = SUBJECT_CATALOG.find((s) => s.id === unit.subject)!;
                    return (
                      <li key={unit.id}>
                        <Link
                          to={`${subMeta.route}?lesson=${encodeURIComponent(unit.id)}`}
                          className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-[#F0F9FF] transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[#183153] truncate">
                              <span className="font-mono text-xs text-[#64748B] mr-2">
                                {String(unit.unitNumber).padStart(2, '0')}
                              </span>
                              {unit.titleEn}
                            </p>
                            <p className="text-xs text-[#64748B] font-sinhala truncate">
                              {unit.titleSi}
                            </p>
                          </div>
                          <span className="text-xs font-semibold shrink-0 text-[#2196D2]">
                            {subMeta.titleEn}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
