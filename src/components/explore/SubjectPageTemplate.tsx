import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Search,
  Video,
} from 'lucide-react';
import {
  OL_EXAM_PREP_GUIDE,
  OL_STARTER_QUESTIONS,
  OL_SYLLABUS_LESSONS,
  SUBJECT_CATALOG,
} from '../../data/olScienceSyllabus';
import { fetchExploreLessons, fetchExploreQuestions } from '../../lib/firestoreService';
import { ExploreLesson, ExploreQuestion, OLGrade, ScienceSubject } from '../../types/platform';
import {
  filterLessons,
  filterQuestions,
  mergeBaselineAndCustomLessons,
  mergeBaselineAndCustomQuestions,
} from '../../utils/quizLogic';
import { sanitizeSafeUrl } from '../../utils/validation';
import { BUILT_IN_DIAGRAMS, renderScienceDiagram } from './ScienceDiagrams';
import { PracticeQuestionsList, QuizRunner } from './QuizRunner';

type SubjectTab =
  | 'lessons'
  | 'definitions'
  | 'diagrams'
  | 'resources'
  | 'practice'
  | 'quiz'
  | 'exam-prep';

const TABS: { id: SubjectTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'lessons', label: 'Lessons & Summaries', icon: BookOpen },
  { id: 'definitions', label: 'Definitions', icon: Layers },
  { id: 'diagrams', label: 'Diagrams', icon: ImageIcon },
  { id: 'resources', label: 'Videos & PDFs', icon: Video },
  { id: 'practice', label: 'Practice Questions', icon: HelpCircle },
  { id: 'quiz', label: 'MCQ Quiz', icon: ClipboardCheck },
  { id: 'exam-prep', label: 'O/L Exam Prep', icon: GraduationCap },
];

export function SubjectPageTemplate({ subjectId }: { subjectId: ScienceSubject }) {
  const meta = SUBJECT_CATALOG.find((s) => s.id === subjectId)!;
  const examGuide = OL_EXAM_PREP_GUIDE[subjectId];
  const [searchParams] = useSearchParams();

  const requestedTab = searchParams.get('tab') as SubjectTab | null;
  const requestedLessonId = searchParams.get('lesson') || '';

  const [tab, setTab] = useState<SubjectTab>(
    requestedTab && TABS.some((t) => t.id === requestedTab) ? requestedTab : 'lessons'
  );
  const [gradeFilter, setGradeFilter] = useState<OLGrade | 'All'>('All');
  const [search, setSearch] = useState('');
  const [highlightedLessonId, setHighlightedLessonId] = useState<string>('');
  const [remoteLessons, setRemoteLessons] = useState<ExploreLesson[]>([]);
  const [remoteQuestions, setRemoteQuestions] = useState<ExploreQuestion[]>([]);

  useEffect(() => {
    void fetchExploreLessons()
      .then((rows) => setRemoteLessons(rows))
      .catch(() => setRemoteLessons([]));
    void fetchExploreQuestions()
      .then((rows) => setRemoteQuestions(rows))
      .catch(() => setRemoteQuestions([]));
  }, [subjectId]);

  useEffect(() => {
    if (requestedTab && TABS.some((t) => t.id === requestedTab)) {
      setTab(requestedTab);
    } else if (requestedLessonId) {
      setTab('lessons');
      setGradeFilter('All');
      setSearch('');
    }
  }, [requestedTab, requestedLessonId]);

  useEffect(() => {
    if (!requestedLessonId || tab !== 'lessons') return;
    setHighlightedLessonId(requestedLessonId);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`lesson-${requestedLessonId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    const clearTimer = window.setTimeout(() => setHighlightedLessonId(''), 3200);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clearTimer);
    };
  }, [requestedLessonId, tab, remoteLessons]);

  const allLessons = useMemo(
    () =>
      mergeBaselineAndCustomLessons(
        OL_SYLLABUS_LESSONS.filter((l) => l.subject === subjectId),
        remoteLessons.filter((l) => l.subject === subjectId)
      ),
    [remoteLessons, subjectId]
  );

  const allQuestions = useMemo(
    () =>
      mergeBaselineAndCustomQuestions(
        OL_STARTER_QUESTIONS.filter((q) => q.subject === subjectId),
        remoteQuestions.filter((q) => q.subject === subjectId)
      ),
    [remoteQuestions, subjectId]
  );

  const visibleLessons = useMemo(
    () => filterLessons(allLessons, { subject: subjectId, grade: gradeFilter, search }),
    [allLessons, subjectId, gradeFilter, search]
  );

  const visibleQuestions = useMemo(
    () => filterQuestions(allQuestions, { subject: subjectId, grade: gradeFilter }),
    [allQuestions, subjectId, gradeFilter]
  );

  const allDefinitions = useMemo(
    () =>
      visibleLessons.flatMap((lesson) =>
        lesson.definitions.map((def) => ({
          ...def,
          grade: lesson.grade,
          unitNumber: lesson.unitNumber,
          unitTitleSi: lesson.titleSi,
        }))
      ),
    [visibleLessons]
  );

  const subjectDiagrams = useMemo(
    () => BUILT_IN_DIAGRAMS.filter((d) => d.subject === subjectId),
    [subjectId]
  );

  const customDiagramLessons = useMemo(
    () => visibleLessons.filter((l) => sanitizeSafeUrl(l.diagramUrl || '')),
    [visibleLessons]
  );

  const resourceLessons = useMemo(
    () =>
      visibleLessons.filter(
        (l) => sanitizeSafeUrl(l.videoUrl || '') || sanitizeSafeUrl(l.pdfUrl || '')
      ),
    [visibleLessons]
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Subject Hero */}
      <section className="relative bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 text-[#183153] border-b border-[#DDF2FF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-5">
          <Link
            to="/explore-science"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#2196D2] hover:text-[#183153] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Explore Science
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="text-xs font-semibold text-[#2196D2] tracking-wide">
                EXPLORE SCIENCE · Official NIE Sri Lankan O/L Syllabus
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#183153]">
                {meta.titleEn}{' '}
                <span className="font-sinhala font-bold text-[#2196D2] block sm:inline">
                  – {meta.titleSi}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] font-sinhala leading-relaxed">
                {meta.overviewSi}
              </p>
            </div>

            <div className="flex items-center gap-6 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#DDF2FF] text-xs tabular-nums shrink-0">
              <div>
                <p className="text-2xl font-extrabold text-[#183153]">{allLessons.length}</p>
                <p className="text-[#64748B]">Syllabus Units</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#2196D2]">
                  {allQuestions.filter((q) => q.questionType === 'mcq').length}
                </p>
                <p className="text-[#64748B]">MCQ Items</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#183153]">
                  {subjectDiagrams.length + customDiagramLessons.length}
                </p>
                <p className="text-[#64748B]">Diagrams</p>
              </div>
            </div>
          </div>

          {/* Sibling subject quick switcher */}
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#DDF2FF] text-xs sm:text-sm">
            {SUBJECT_CATALOG.map((s) => (
              <Link
                key={s.id}
                to={s.route}
                className={`font-semibold transition-colors ${
                  s.id === subjectId
                    ? 'text-[#2196D2] underline underline-offset-4'
                    : 'text-[#64748B] hover:text-[#183153]'
                }`}
              >
                {s.titleEn} · {s.titleSi}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Tabs Bar */}
        <div
          role="tablist"
          aria-label="Subject learning sections"
          className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#DDF2FF]"
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'btn-blue-gradient'
                    : 'bg-white text-[#183153] border border-[#DDF2FF] hover:bg-[#F0F9FF]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Grade Filter & Search */}
        {tab !== 'exam-prep' && (
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex items-center gap-2">
              {(['All', 'Grade 10', 'Grade 11'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeFilter(g)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    gradeFilter === g
                      ? 'bg-[#2196D2] text-white border-[#2196D2]'
                      : 'bg-white text-[#183153] border-[#DDF2FF] hover:bg-[#F0F9FF]'
                  }`}
                >
                  {g === 'All' ? 'All Grades' : g}
                </button>
              ))}
            </div>

            {(tab === 'lessons' || tab === 'definitions') && (
              <div className="relative sm:w-80">
                <Search className="w-4 h-4 text-[#2196D2] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search unit or Sinhala term..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/50 focus:bg-white text-sm text-[#183153] placeholder:text-[#64748B]"
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 1: Lessons & Summaries */}
        {tab === 'lessons' && (
          <div className="space-y-4">
            {visibleLessons.length === 0 ? (
              <div className="edu-card rounded-2xl p-8 text-center text-sm text-[#64748B]">
                No syllabus units match your search.
              </div>
            ) : (
              visibleLessons.map((lesson) => {
                const safeVideo = sanitizeSafeUrl(lesson.videoUrl || '');
                const safePdf = sanitizeSafeUrl(lesson.pdfUrl || '');
                const safeDiagramImg = sanitizeSafeUrl(lesson.diagramUrl || '');
                return (
                  <article
                    id={`lesson-${lesson.id}`}
                    key={lesson.id}
                    className={`edu-card rounded-2xl p-6 space-y-4 scroll-mt-24 transition-all ${
                      highlightedLessonId === lesson.id
                        ? 'ring-2 ring-[#2196D2] bg-[#F0F9FF]/45'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-[#DDF2FF] pb-3">
                      <div>
                        <p className="text-xs font-semibold tabular-nums text-[#2196D2]">
                          {lesson.grade} · Unit {String(lesson.unitNumber).padStart(2, '0')}
                          {lesson.isExamFocus ? ' · High O/L Exam Focus' : ''}
                        </p>
                        <h2 className="text-lg sm:text-xl font-bold text-[#183153] mt-0.5">
                          {lesson.titleEn}{' '}
                          <span className="font-sinhala text-[#64748B] font-semibold">
                            — {lesson.titleSi}
                          </span>
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-3 font-sinhala">
                      <div>
                        <p className="text-xs font-sans font-semibold text-[#64748B] mb-1">
                          Lesson Summary (පාඩම් සාරාංශය)
                        </p>
                        <p className="text-sm text-[#183153] leading-relaxed">{lesson.summarySi}</p>
                      </div>
                      {lesson.explanationSi && (
                        <div>
                          <p className="text-xs font-sans font-semibold text-[#64748B] mb-1">
                            Sinhala Explanation (සිංහල පැහැදිලි කිරීම)
                          </p>
                          <p className="text-sm text-[#183153]/90 leading-relaxed whitespace-pre-line">
                            {lesson.explanationSi}
                          </p>
                        </div>
                      )}
                    </div>

                    {lesson.definitions.length > 0 && (
                      <div className="bg-[#F0F9FF] rounded-xl p-4 space-y-2 border border-[#DDF2FF]">
                        <p className="text-xs font-semibold text-[#2196D2]">
                          Key Definitions (වැදගත් නිර්වචන)
                        </p>
                        <dl className="space-y-1.5 text-sm font-sinhala">
                          {lesson.definitions.map((d, i) => (
                            <div key={`${lesson.id}-def-${i}`}>
                              <dt className="font-bold text-[#183153] inline">
                                {d.termSi} ({d.termEn}):{' '}
                              </dt>
                              <dd className="text-[#64748B] inline">{d.definitionSi}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}

                    {lesson.diagramSvgKey && (
                      <div className="pt-2 space-y-2">
                        <div className="border border-[#DDF2FF] rounded-xl overflow-hidden bg-[#F0F9FF]/40">
                          {renderScienceDiagram(lesson.diagramSvgKey)}
                        </div>
                        {lesson.diagramCaptionSi && (
                          <p className="text-xs text-[#64748B] font-sinhala">
                            {lesson.diagramCaptionSi}
                          </p>
                        )}
                      </div>
                    )}

                    {safeDiagramImg && (
                      <div className="pt-2 space-y-2">
                        <img
                          src={safeDiagramImg}
                          alt={lesson.titleEn}
                          className="max-h-96 rounded-xl border border-[#DDF2FF] object-contain bg-white"
                        />
                        {lesson.diagramCaptionSi && (
                          <p className="text-xs text-[#64748B] font-sinhala">
                            {lesson.diagramCaptionSi}
                          </p>
                        )}
                      </div>
                    )}

                    {(safeVideo || safePdf) && (
                      <div className="flex flex-wrap gap-3 pt-2 border-t border-[#DDF2FF]">
                        {safeVideo && (
                          <a
                            href={safeVideo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-blue-gradient inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
                          >
                            <Video className="w-3.5 h-3.5" />
                            Watch Lesson Video
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {safePdf && (
                          <a
                            href={safePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-xs font-semibold hover:bg-[#F0F9FF]"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#2196D2]" />
                            Open PDF Resource
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: Definitions */}
        {tab === 'definitions' && (
          <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
            {allDefinitions.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#64748B]">
                No definitions match your current filter.
              </p>
            ) : (
              allDefinitions.map((def, i) => (
                <div key={`${def.termEn}-${i}`} className="p-5 space-y-1">
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {def.grade} · Unit {String(def.unitNumber).padStart(2, '0')} · {def.unitTitleSi}
                  </p>
                  <h3 className="text-base font-bold text-[#183153] font-sinhala">
                    {def.termSi}{' '}
                    <span className="font-sans font-medium text-[#2196D2] text-sm">
                      ({def.termEn})
                    </span>
                  </h3>
                  <p className="text-sm text-[#64748B] font-sinhala leading-relaxed">
                    {def.definitionSi}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: Diagrams */}
        {tab === 'diagrams' && (
          <div className="grid grid-cols-1 gap-6">
            {subjectDiagrams.map((diag) => (
              <figure
                key={diag.key}
                className="edu-card rounded-2xl overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-[#DDF2FF]">
                  <p className="text-xs font-semibold tabular-nums text-[#2196D2]">
                    {diag.unitLabel}
                  </p>
                  <h3 className="text-lg font-bold text-[#183153] mt-0.5">
                    {diag.titleEn} <span className="font-sinhala text-[#64748B]">— {diag.titleSi}</span>
                  </h3>
                </div>
                <div className="p-4 sm:p-6 bg-[#F0F9FF]/40">{renderScienceDiagram(diag.key)}</div>
                <figcaption className="px-6 py-3 border-t border-[#DDF2FF] text-xs sm:text-sm text-[#64748B] font-sinhala">
                  {diag.captionSi}
                </figcaption>
              </figure>
            ))}

            {customDiagramLessons.map((l) => (
              <figure
                key={`custom-diag-${l.id}`}
                className="edu-card rounded-2xl overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-[#DDF2FF]">
                  <p className="text-xs font-semibold tabular-nums text-[#2196D2]">
                    {l.grade} · Unit {String(l.unitNumber).padStart(2, '0')} · Teacher Diagram
                  </p>
                  <h3 className="text-lg font-bold text-[#183153]">{l.titleEn}</h3>
                </div>
                <div className="p-6 flex justify-center bg-[#F0F9FF]/40">
                  <img
                    src={sanitizeSafeUrl(l.diagramUrl || '') || undefined}
                    alt={l.titleEn}
                    className="max-h-[460px] object-contain rounded-lg"
                  />
                </div>
                {l.diagramCaptionSi && (
                  <figcaption className="px-6 py-3 border-t border-[#DDF2FF] text-xs sm:text-sm text-[#64748B] font-sinhala">
                    {l.diagramCaptionSi}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {/* TAB 4: Videos & PDFs */}
        {tab === 'resources' && (
          <div className="space-y-4">
            {resourceLessons.length === 0 ? (
              <div className="edu-card rounded-2xl p-8 space-y-3">
                <h2 className="text-lg font-bold text-[#183153]">
                  Teacher-Uploaded Videos &amp; PDF Learning Resources
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-2xl">
                  No external videos or PDFs have been attached to {meta.titleEn} units yet. The teacher can publish official YouTube links, video lessons, and PDF worksheets from the Admin Dashboard under Explore Science.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/youtube"
                    className="btn-blue-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
                  >
                    <Video className="w-4 h-4" />
                    View Public YouTube Library
                  </Link>
                  <Link
                    to="/tutes"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-xs font-semibold hover:bg-[#F0F9FF]"
                  >
                    <FileText className="w-4 h-4 text-[#2196D2]" />
                    Approved Student PDF Tutes
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resourceLessons.map((l) => {
                  const vUrl = sanitizeSafeUrl(l.videoUrl || '');
                  const pUrl = sanitizeSafeUrl(l.pdfUrl || '');
                  return (
                    <article
                      key={`res-${l.id}`}
                      className="edu-card rounded-2xl p-5 space-y-3"
                    >
                      <p className="text-xs font-semibold tabular-nums text-[#2196D2]">
                        {l.grade} · Unit {String(l.unitNumber).padStart(2, '0')}
                      </p>
                      <h3 className="text-base font-bold text-[#183153]">
                        {l.titleEn} <span className="font-sinhala text-[#64748B]">— {l.titleSi}</span>
                      </h3>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {vUrl && (
                          <a
                            href={vUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-blue-gradient inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
                          >
                            <Video className="w-3.5 h-3.5" />
                            Watch Video
                          </a>
                        )}
                        {pUrl && (
                          <a
                            href={pUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-xs font-semibold hover:bg-[#F0F9FF]"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#2196D2]" />
                            Download PDF
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Practice Questions */}
        {tab === 'practice' && <PracticeQuestionsList questions={visibleQuestions} />}

        {/* TAB 6: MCQ Quiz */}
        {tab === 'quiz' && (
          <QuizRunner questions={visibleQuestions} accentBadgeClass="btn-blue-gradient" />
        )}

        {/* TAB 7: O/L Exam Prep */}
        {tab === 'exam-prep' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="edu-card rounded-2xl p-6 space-y-4">
                <h2 className="text-xl font-bold text-[#183153]">
                  O/L Examination Focus — <span className="font-sinhala text-[#2196D2]">{meta.titleSi}</span>
                </h2>
                <div className="space-y-2.5 text-sm text-[#64748B] font-sinhala leading-relaxed">
                  {examGuide.paperStructureSi.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="edu-card rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-[#183153]">
                  Examination Tips (විභාග උපදෙස්)
                </h3>
                <ul className="space-y-2.5 text-sm text-[#64748B] font-sinhala leading-relaxed list-disc pl-5">
                  {examGuide.examTipsSi.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F0F9FF] border border-[#DDF2FF] text-[#183153] rounded-2xl p-6 space-y-4 shadow-[0_10px_30px_-16px_rgba(33,150,210,0.2)]">
                <h3 className="text-base font-bold text-[#183153]">
                  Key Formulas &amp; Facts (ප්‍රධාන සූත්‍ර / කරුණු)
                </h3>
                <dl className="divide-y divide-[#DDF2FF] text-sm">
                  {examGuide.keyFormulasOrFacts.map((item, i) => (
                    <div key={i} className="py-3 flex flex-col gap-0.5">
                      <dt className="text-xs text-[#64748B] font-sinhala">{item.label}</dt>
                      <dd className="font-mono text-sm font-semibold text-[#2196D2] tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="edu-card rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#183153]">
                  High-Focus Units for O/L
                </h3>
                <ul className="divide-y divide-[#DDF2FF] text-xs sm:text-sm">
                  {allLessons
                    .filter((l) => l.isExamFocus)
                    .map((l) => (
                      <li key={l.id} className="py-2 flex items-center justify-between gap-2">
                        <span className="font-sinhala text-[#183153]">{l.titleSi}</span>
                        <span className="text-[#64748B] tabular-nums shrink-0">
                          {l.grade.replace('Grade ', 'G')} · U{String(l.unitNumber).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
