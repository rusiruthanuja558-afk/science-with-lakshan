import { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2, Upload } from 'lucide-react';
import {
  deleteExploreLesson,
  deleteExploreQuestion,
  uploadExploreAssetFile,
  upsertExploreLesson,
  upsertExploreQuestion,
} from '../../lib/firestoreService';
import { parseFriendlyError } from '../../lib/firebase';
import {
  ExploreDefinition,
  ExploreLesson,
  ExploreQuestion,
  ExploreQuestionType,
  OLGrade,
  ScienceSubject,
} from '../../types/platform';
import { OL_STARTER_QUESTIONS, OL_SYLLABUS_LESSONS } from '../../data/olScienceSyllabus';
import {
  mergeBaselineAndCustomLessons,
  mergeBaselineAndCustomQuestions,
  validateMcqDraft,
} from '../../utils/quizLogic';

interface AdminExplorePanelProps {
  remoteLessons: ExploreLesson[];
  remoteQuestions: ExploreQuestion[];
  onNotify: (text: string, isError?: boolean) => void;
  onRefresh: () => Promise<void>;
}

const EMPTY_LESSON = {
  id: '' as string,
  subject: 'biology' as ScienceSubject,
  grade: 'Grade 10' as OLGrade,
  unitNumber: 1,
  titleEn: '',
  titleSi: '',
  summarySi: '',
  explanationSi: '',
  definitionsText: '',
  diagramUrl: '',
  diagramSvgKey: '',
  diagramCaptionSi: '',
  videoUrl: '',
  pdfUrl: '',
  isExamFocus: true,
};

const EMPTY_QUESTION = {
  id: '' as string,
  subject: 'biology' as ScienceSubject,
  grade: 'Grade 10' as OLGrade,
  unitNumber: 1,
  questionType: 'mcq' as ExploreQuestionType,
  questionSi: '',
  opt0: '',
  opt1: '',
  opt2: '',
  opt3: '',
  correctIndex: 0,
  explanationSi: '',
  answerGuideSi: '',
};

function parseDefinitionsText(raw: string): ExploreDefinition[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [termSi = '', termEn = '', ...rest] = line.split('|').map((s) => s.trim());
      return { termSi, termEn, definitionSi: rest.join(' | ') };
    })
    .filter((d) => d.termSi || d.termEn);
}

function serializeDefinitions(defs: ExploreDefinition[]): string {
  return (defs || []).map((d) => `${d.termSi} | ${d.termEn} | ${d.definitionSi}`).join('\n');
}

export function AdminExplorePanel({
  remoteLessons,
  remoteQuestions,
  onNotify,
  onRefresh,
}: AdminExplorePanelProps) {
  const [subTab, setSubTab] = useState<'lessons' | 'questions'>('lessons');
  const [lessonForm, setLessonForm] = useState(EMPTY_LESSON);
  const [questionForm, setQuestionForm] = useState(EMPTY_QUESTION);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [filterSubject, setFilterSubject] = useState<ScienceSubject | 'all'>('all');

  const allLessons = useMemo(
    () =>
      mergeBaselineAndCustomLessons(OL_SYLLABUS_LESSONS, remoteLessons).filter(
        (l) => filterSubject === 'all' || l.subject === filterSubject
      ),
    [remoteLessons, filterSubject]
  );

  const allQuestions = useMemo(
    () =>
      mergeBaselineAndCustomQuestions(OL_STARTER_QUESTIONS, remoteQuestions).filter(
        (q) => filterSubject === 'all' || q.subject === filterSubject
      ),
    [remoteQuestions, filterSubject]
  );

  const remoteLessonIds = useMemo(() => new Set(remoteLessons.map((l) => l.id)), [remoteLessons]);
  const remoteQuestionIds = useMemo(
    () => new Set(remoteQuestions.map((q) => q.id)),
    [remoteQuestions]
  );

  const handleUploadAsset = async (
    file: File | undefined,
    field: 'diagramUrl' | 'pdfUrl'
  ) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadExploreAssetFile(file);
      setLessonForm((prev) => ({ ...prev, [field]: url }));
      onNotify(`Uploaded ${file.name} to Firebase Storage.`);
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.titleEn.trim() || !lessonForm.titleSi.trim() || !lessonForm.summarySi.trim()) {
      onNotify('English title, Sinhala title, and Sinhala summary are required.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertExploreLesson(
        {
          subject: lessonForm.subject,
          grade: lessonForm.grade,
          unitNumber: Number(lessonForm.unitNumber) || 1,
          titleEn: lessonForm.titleEn,
          titleSi: lessonForm.titleSi,
          summarySi: lessonForm.summarySi,
          explanationSi: lessonForm.explanationSi,
          definitions: parseDefinitionsText(lessonForm.definitionsText),
          diagramUrl: lessonForm.diagramUrl || undefined,
          diagramSvgKey: lessonForm.diagramSvgKey || undefined,
          diagramCaptionSi: lessonForm.diagramCaptionSi || undefined,
          videoUrl: lessonForm.videoUrl || undefined,
          pdfUrl: lessonForm.pdfUrl || undefined,
          isExamFocus: lessonForm.isExamFocus,
        },
        lessonForm.id || undefined
      );
      await onRefresh();
      setLessonForm(EMPTY_LESSON);
      onNotify('Explore Science lesson saved successfully.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setSaving(false);
    }
  };

  const handleEditLesson = (lesson: ExploreLesson) => {
    setLessonForm({
      id: lesson.id,
      subject: lesson.subject,
      grade: lesson.grade,
      unitNumber: lesson.unitNumber,
      titleEn: lesson.titleEn,
      titleSi: lesson.titleSi,
      summarySi: lesson.summarySi,
      explanationSi: lesson.explanationSi,
      definitionsText: serializeDefinitions(lesson.definitions),
      diagramUrl: lesson.diagramUrl || '',
      diagramSvgKey: lesson.diagramSvgKey || '',
      diagramCaptionSi: lesson.diagramCaptionSi || '',
      videoUrl: lesson.videoUrl || '',
      pdfUrl: lesson.pdfUrl || '',
      isExamFocus: lesson.isExamFocus,
    });
    setSubTab('lessons');
  };

  const handleDeleteLesson = async (id: string) => {
    try {
      await deleteExploreLesson(id);
      await onRefresh();
      onNotify('Custom lesson override removed.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const options = [
      questionForm.opt0,
      questionForm.opt1,
      questionForm.opt2,
      questionForm.opt3,
    ].map((o) => o.trim()).filter(Boolean);

    if (questionForm.questionType === 'mcq') {
      const errMsg = validateMcqDraft({
        questionSi: questionForm.questionSi,
        options,
        correctIndex: questionForm.correctIndex,
      });
      if (errMsg) {
        onNotify(errMsg, true);
        return;
      }
    } else if (questionForm.questionSi.trim().length < 5) {
      onNotify('Question text must be at least 5 characters.', true);
      return;
    }

    setSaving(true);
    try {
      await upsertExploreQuestion(
        {
          subject: questionForm.subject,
          grade: questionForm.grade,
          unitNumber: Number(questionForm.unitNumber) || 1,
          questionType: questionForm.questionType,
          questionSi: questionForm.questionSi,
          options: questionForm.questionType === 'mcq' ? options : [],
          correctIndex: questionForm.questionType === 'mcq' ? questionForm.correctIndex : 0,
          explanationSi: questionForm.explanationSi,
          answerGuideSi: questionForm.answerGuideSi,
        },
        questionForm.id || undefined
      );
      await onRefresh();
      setQuestionForm(EMPTY_QUESTION);
      onNotify('Explore Science question saved successfully.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setSaving(false);
    }
  };

  const handleEditQuestion = (q: ExploreQuestion) => {
    setQuestionForm({
      id: q.id,
      subject: q.subject,
      grade: q.grade,
      unitNumber: q.unitNumber,
      questionType: q.questionType,
      questionSi: q.questionSi,
      opt0: q.options[0] || '',
      opt1: q.options[1] || '',
      opt2: q.options[2] || '',
      opt3: q.options[3] || '',
      correctIndex: q.correctIndex,
      explanationSi: q.explanationSi || '',
      answerGuideSi: q.answerGuideSi || '',
    });
    setSubTab('questions');
  };

  const handleDeleteQuestion = async (id: string) => {
    try {
      await deleteExploreQuestion(id);
      await onRefresh();
      onNotify('Custom question removed.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation & Subject Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('lessons')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
              subTab === 'lessons'
                ? 'btn-blue-gradient border-transparent shadow-sm'
                : 'bg-white text-[#183153] border-[#DDF2FF] hover:bg-[#F0F9FF]'
            }`}
          >
            Lessons, Diagrams &amp; Resources ({allLessons.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('questions')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
              subTab === 'questions'
                ? 'btn-blue-gradient border-transparent shadow-sm'
                : 'bg-white text-[#183153] border-[#DDF2FF] hover:bg-[#F0F9FF]'
            }`}
          >
            MCQ &amp; Practice Questions ({allQuestions.length})
          </button>
        </div>

        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value as ScienceSubject | 'all')}
          className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs sm:text-sm"
        >
          <option value="all">All Subjects</option>
          <option value="biology">Biology – ජීව විද්‍යාව</option>
          <option value="chemistry">Chemistry – රසායන විද්‍යාව</option>
          <option value="physics">Physics – භෞතික විද්‍යාව</option>
        </select>
      </div>

      {/* LESSONS CMS */}
      {subTab === 'lessons' && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveLesson}
            className="edu-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#183153]">
                {lessonForm.id ? `Edit Lesson (${lessonForm.id})` : 'Add New Explore Science Lesson'}
              </h2>
              {lessonForm.id && (
                <button
                  type="button"
                  onClick={() => setLessonForm(EMPTY_LESSON)}
                  className="text-xs text-[#64748B] hover:text-[#183153] underline"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block text-xs font-medium text-[#183153]">
                Subject
                <select
                  value={lessonForm.subject}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, subject: e.target.value as ScienceSubject }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                >
                  <option value="biology">Biology</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="physics">Physics</option>
                </select>
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Grade
                <select
                  value={lessonForm.grade}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, grade: e.target.value as OLGrade }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                >
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                </select>
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Unit Number
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={lessonForm.unitNumber}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, unitNumber: Number(e.target.value) }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-medium text-[#183153]">
                Title (English)
                <input
                  type="text"
                  required
                  value={lessonForm.titleEn}
                  onChange={(e) => setLessonForm((p) => ({ ...p, titleEn: e.target.value }))}
                  placeholder="e.g. Photosynthesis"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                />
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Title (Sinhala)
                <input
                  type="text"
                  required
                  value={lessonForm.titleSi}
                  onChange={(e) => setLessonForm((p) => ({ ...p, titleSi: e.target.value }))}
                  placeholder="e.g. ප්‍රභාසංශ්ලේෂණය"
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-[#183153]">
              Lesson Summary (Sinhala)
              <textarea
                rows={2}
                required
                value={lessonForm.summarySi}
                onChange={(e) => setLessonForm((p) => ({ ...p, summarySi: e.target.value }))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
              />
            </label>

            <label className="block text-xs font-medium text-[#183153]">
              Detailed Explanation (Sinhala)
              <textarea
                rows={3}
                value={lessonForm.explanationSi}
                onChange={(e) => setLessonForm((p) => ({ ...p, explanationSi: e.target.value }))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
              />
            </label>

            <label className="block text-xs font-medium text-[#183153]">
              Key Definitions (one per line: Sinhala Term | English Term | Sinhala Definition)
              <textarea
                rows={3}
                value={lessonForm.definitionsText}
                onChange={(e) =>
                  setLessonForm((p) => ({ ...p, definitionsText: e.target.value }))
                }
                placeholder="සෛලය | Cell | සජීවීන්ගේ මූලික ඒකකයයි."
                className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#183153]">
                  Diagram Image URL
                  <input
                    type="url"
                    value={lessonForm.diagramUrl}
                    onChange={(e) => setLessonForm((p) => ({ ...p, diagramUrl: e.target.value }))}
                    placeholder="https://..."
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs"
                  />
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2196D2] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Uploading...' : 'Upload diagram image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    className="sr-only"
                    onChange={(e) => void handleUploadAsset(e.target.files?.[0], 'diagramUrl')}
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-[#183153]">
                Educational Video URL (YouTube / MP4)
                <input
                  type="url"
                  value={lessonForm.videoUrl}
                  onChange={(e) => setLessonForm((p) => ({ ...p, videoUrl: e.target.value }))}
                  placeholder="https://youtube.com/watch?v=..."
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs"
                />
              </label>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#183153]">
                  PDF Learning Resource URL
                  <input
                    type="url"
                    value={lessonForm.pdfUrl}
                    onChange={(e) => setLessonForm((p) => ({ ...p, pdfUrl: e.target.value }))}
                    placeholder="https://..."
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs"
                  />
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2196D2] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Uploading...' : 'Upload PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    disabled={uploading}
                    className="sr-only"
                    onChange={(e) => void handleUploadAsset(e.target.files?.[0], 'pdfUrl')}
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#183153]">
                <input
                  type="checkbox"
                  checked={lessonForm.isExamFocus}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, isExamFocus: e.target.checked }))
                  }
                />
                Mark as High O/L Exam Focus
              </label>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg btn-blue-gradient disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                {saving ? 'Saving...' : lessonForm.id ? 'Update Lesson' : 'Save Lesson'}
              </button>
            </div>
          </form>

          {/* Lesson Directory */}
          <div className="edu-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
                <thead className="bg-[#F0F9FF] border-b border-[#DDF2FF] text-xs text-[#64748B]">
                  <tr>
                    <th className="py-3 px-4">Unit</th>
                    <th className="py-3 px-3">Subject</th>
                    <th className="py-3 px-3">Title</th>
                    <th className="py-3 px-3">Source</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDF2FF]">
                  {allLessons.map((lesson) => {
                    const isCustom = remoteLessonIds.has(lesson.id);
                    return (
                      <tr key={lesson.id}>
                        <td className="py-2.5 px-4 tabular-nums whitespace-nowrap">
                          {lesson.grade.replace('Grade ', 'G')} · U{String(lesson.unitNumber).padStart(2, '0')}
                        </td>
                        <td className="py-2.5 px-3 capitalize">{lesson.subject}</td>
                        <td className="py-2.5 px-3">
                          <p className="font-semibold text-[#183153]">{lesson.titleEn}</p>
                          <p className="text-xs text-[#64748B] font-sinhala">{lesson.titleSi}</p>
                        </td>
                        <td className="py-2.5 px-3 text-xs text-[#64748B]">
                          {isCustom ? 'Saved in DB' : 'NIE Baseline'}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => handleEditLesson(lesson)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs font-semibold hover:bg-[#F0F9FF]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => void handleDeleteLesson(lesson.id)}
                              aria-label={`Delete ${lesson.titleEn}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* QUESTIONS CMS */}
      {subTab === 'questions' && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveQuestion}
            className="edu-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#183153]">
                {questionForm.id ? `Edit Question (${questionForm.id})` : 'Add MCQ or Practice Question'}
              </h2>
              {questionForm.id && (
                <button
                  type="button"
                  onClick={() => setQuestionForm(EMPTY_QUESTION)}
                  className="text-xs text-[#64748B] hover:text-[#183153] underline"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="block text-xs font-medium text-[#183153]">
                Subject
                <select
                  value={questionForm.subject}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, subject: e.target.value as ScienceSubject }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                >
                  <option value="biology">Biology</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="physics">Physics</option>
                </select>
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Grade
                <select
                  value={questionForm.grade}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, grade: e.target.value as OLGrade }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                >
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                </select>
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Unit No.
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={questionForm.unitNumber}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, unitNumber: Number(e.target.value) }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                />
              </label>
              <label className="block text-xs font-medium text-[#183153]">
                Type
                <select
                  value={questionForm.questionType}
                  onChange={(e) =>
                    setQuestionForm((p) => ({
                      ...p,
                      questionType: e.target.value as ExploreQuestionType,
                    }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                >
                  <option value="mcq">MCQ Quiz</option>
                  <option value="practice">Practice Question</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-medium text-[#183153]">
              Question (Sinhala)
              <textarea
                rows={2}
                required
                value={questionForm.questionSi}
                onChange={(e) => setQuestionForm((p) => ({ ...p, questionSi: e.target.value }))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
              />
            </label>

            {questionForm.questionType === 'mcq' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['opt0', 'opt1', 'opt2', 'opt3'] as const).map((key, idx) => (
                    <label key={key} className="block text-xs font-medium text-[#183153]">
                      Option ({idx + 1})
                      <input
                        type="text"
                        value={questionForm[key]}
                        onChange={(e) =>
                          setQuestionForm((p) => ({ ...p, [key]: e.target.value }))
                        }
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
                      />
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block text-xs font-medium text-[#183153]">
                    Correct Option
                    <select
                      value={questionForm.correctIndex}
                      onChange={(e) =>
                        setQuestionForm((p) => ({ ...p, correctIndex: Number(e.target.value) }))
                      }
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
                    >
                      <option value={0}>Option (1)</option>
                      <option value={1}>Option (2)</option>
                      <option value={2}>Option (3)</option>
                      <option value={3}>Option (4)</option>
                    </select>
                  </label>
                  <label className="block text-xs font-medium text-[#183153]">
                    Explanation (Sinhala)
                    <input
                      type="text"
                      value={questionForm.explanationSi}
                      onChange={(e) =>
                        setQuestionForm((p) => ({ ...p, explanationSi: e.target.value }))
                      }
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <label className="block text-xs font-medium text-[#183153]">
                Model Answer Guide (Sinhala)
                <textarea
                  rows={3}
                  value={questionForm.answerGuideSi}
                  onChange={(e) =>
                    setQuestionForm((p) => ({ ...p, answerGuideSi: e.target.value }))
                  }
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala"
                />
              </label>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg btn-blue-gradient disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                {saving ? 'Saving...' : questionForm.id ? 'Update Question' : 'Save Question'}
              </button>
            </div>
          </form>

          <div className="edu-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
                <thead className="bg-[#F0F9FF] border-b border-[#DDF2FF] text-xs text-[#64748B]">
                  <tr>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-3">Unit</th>
                    <th className="py-3 px-3">Question</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDF2FF]">
                  {allQuestions.map((q) => {
                    const isCustom = remoteQuestionIds.has(q.id);
                    return (
                      <tr key={q.id}>
                        <td className="py-2.5 px-4 uppercase text-xs font-semibold">
                          {q.questionType}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums whitespace-nowrap capitalize">
                          {q.subject} · {q.grade.replace('Grade ', 'G')} U{String(q.unitNumber).padStart(2, '0')}
                        </td>
                        <td className="py-2.5 px-3 font-sinhala text-[#183153] max-w-md truncate">
                          {q.questionSi}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => handleEditQuestion(q)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-xs font-semibold hover:bg-[#F0F9FF]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => void handleDeleteQuestion(q.id)}
                              aria-label={`Delete question ${q.id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
