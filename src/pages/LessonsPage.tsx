import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Atom, BookOpen, Dna, FlaskConical, Search } from 'lucide-react';
import { OL_SYLLABUS_LESSONS, SUBJECT_CATALOG } from '../data/olScienceSyllabus';
import { fetchExploreLessons } from '../lib/firestoreService';
import { ExploreLesson, OLGrade, ScienceSubject } from '../types/platform';
import { filterLessons, mergeBaselineAndCustomLessons } from '../utils/quizLogic';
import { ScienceBackground } from '../components/ScienceBackground';

const SUBJECT_META_ICON: Record<ScienceSubject, React.ComponentType<{ className?: string }>> = {
  biology: Dna,
  chemistry: FlaskConical,
  physics: Atom,
};

export function LessonsPage() {
  const [remoteLessons, setRemoteLessons] = useState<ExploreLesson[]>([]);
  const [subjectFilter, setSubjectFilter] = useState<ScienceSubject | 'all'>('all');
  const [gradeFilter, setGradeFilter] = useState<OLGrade | 'All'>('All');
  const [search, setSearch] = useState('');
  const [examFocusOnly, setExamFocusOnly] = useState(false);

  useEffect(() => {
    void fetchExploreLessons()
      .then(setRemoteLessons)
      .catch(() => setRemoteLessons([]));
  }, []);

  const mergedLessons = useMemo(
    () => mergeBaselineAndCustomLessons(OL_SYLLABUS_LESSONS, remoteLessons),
    [remoteLessons]
  );

  const visibleLessons = useMemo(
    () =>
      filterLessons(mergedLessons, {
        subject: subjectFilter === 'all' ? undefined : subjectFilter,
        grade: gradeFilter,
        search,
        examFocusOnly,
      }),
    [mergedLessons, subjectFilter, gradeFilter, search, examFocusOnly]
  );

  const resetFilters = () => {
    setSubjectFilter('all');
    setGradeFilter('All');
    setSearch('');
    setExamFocusOnly(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 border-b border-[#DDF2FF] overflow-hidden">
        <ScienceBackground />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#2196D2]">
              Official NIE O/L Science Syllabus
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183153] tracking-tight">
              Science Lessons Library
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] font-sinhala leading-relaxed">
              10 හා 11 ශ්‍රේණි නිල සාමාන්‍ය පෙළ විද්‍යාව විෂය නිර්දේශයේ ඒකක {mergedLessons.length}ම
              පැහැදිලි සිංහල සාරාංශ, රූප සටහන් සහ ප්‍රශ්නාවලි සමඟ පහසුවෙන් සොයා අධ්‍යයනය කරන්න.
            </p>
          </motion.div>

          {/* Search Bar */}
          <div className="max-w-2xl relative pt-1">
            <Search className="w-5 h-5 text-[#2196D2] absolute left-4 top-1/2 -translate-y-1/2 mt-0.5 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lesson title, Sinhala term, or unit number..."
              aria-label="Search O/L Science lessons"
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-[#DDF2FF] shadow-[0_10px_28px_-14px_rgba(33,150,210,0.28)] text-sm sm:text-base text-[#183153] placeholder:text-[#64748B] focus:border-[#2196D2] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Filters & Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#DDF2FF]">
          {/* Subject Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter lessons by subject">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                subjectFilter === 'all'
                  ? 'btn-blue-gradient border-transparent'
                  : 'bg-white text-[#183153] border-[#DDF2FF] hover:bg-[#F0F9FF]'
              }`}
            >
              All Subjects
            </button>
            {SUBJECT_CATALOG.map((subject) => {
              const Icon = SUBJECT_META_ICON[subject.id];
              const active = subjectFilter === subject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => setSubjectFilter(subject.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'btn-blue-gradient border-transparent'
                      : 'bg-white text-[#183153] border-[#DDF2FF] hover:bg-[#F0F9FF]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {subject.titleEn}
                </button>
              );
            })}
          </div>

          {/* Grade & Exam Focus */}
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Grade 10', 'Grade 11'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  gradeFilter === g
                    ? 'bg-[#2196D2] text-white border-[#2196D2]'
                    : 'bg-[#F0F9FF] text-[#183153] border-[#DDF2FF] hover:bg-[#DDF2FF]'
                }`}
              >
                {g === 'All' ? 'All Grades' : g}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setExamFocusOnly((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                examFocusOnly
                  ? 'bg-[#183153] text-white border-[#183153]'
                  : 'bg-white text-[#64748B] border-[#DDF2FF] hover:text-[#183153] hover:bg-[#F0F9FF]'
              }`}
            >
              Exam Focus Only
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#64748B] tabular-nums">
          <p>
            Showing <strong className="text-[#183153]">{visibleLessons.length}</strong> of{' '}
            {mergedLessons.length} official syllabus lessons
          </p>
          {(subjectFilter !== 'all' || gradeFilter !== 'All' || search || examFocusOnly) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#2196D2] font-semibold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {visibleLessons.length === 0 ? (
          <div className="edu-card rounded-2xl p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-[#2196D2] mx-auto" />
            <h2 className="text-lg font-bold text-[#183153]">No matching lessons found</h2>
            <p className="text-sm text-[#64748B]">
              Try clearing a filter or searching with another Sinhala or English keyword.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              Show All Lessons
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleLessons.map((lesson, idx) => {
              const Icon = SUBJECT_META_ICON[lesson.subject];
              const subMeta = SUBJECT_CATALOG.find((s) => s.id === lesson.subject)!;
              return (
                <motion.article
                  key={lesson.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min((idx % 6) * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0 group-hover:bg-[#DDF2FF]/70 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-[#64748B] text-right tabular-nums leading-snug">
                        {subMeta.titleEn} · {lesson.grade}
                        <span className="block text-[#2196D2]">
                          Unit {String(lesson.unitNumber).padStart(2, '0')}
                          {lesson.isExamFocus ? ' · Exam Focus' : ''}
                        </span>
                      </p>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#183153] leading-snug group-hover:text-[#2196D2] transition-colors">
                        {lesson.titleEn}
                      </h2>
                      <p className="text-sm font-semibold text-[#2196D2] font-sinhala mt-0.5">
                        {lesson.titleSi}
                      </p>
                    </div>

                    <p className="text-sm text-[#64748B] font-sinhala leading-relaxed line-clamp-3">
                      {lesson.summarySi}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DDF2FF] flex items-center justify-between gap-3">
                    <Link
                      to={`/explore-science/${lesson.subject}?lesson=${encodeURIComponent(lesson.id)}`}
                      className="btn-blue-gradient inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold w-full"
                    >
                      View Lesson
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
