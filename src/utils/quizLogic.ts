import { ExploreLesson, ExploreQuestion, OLGrade, ScienceSubject } from '../types/platform';

export interface QuizResultSummary {
  total: number;
  answered: number;
  correct: number;
  wrong: number;
  unanswered: number;
  percentage: number;
  bandLabelSi: string;
  bandLabelEn: string;
  wrongQuestionIds: string[];
}

export function evaluateQuizAnswers(
  questions: ExploreQuestion[],
  selectedAnswers: Record<string, number>
): QuizResultSummary {
  const mcqQuestions = questions.filter((q) => q.questionType === 'mcq' && q.options.length >= 2);
  const total = mcqQuestions.length;
  let answered = 0;
  let correct = 0;
  let wrong = 0;
  const wrongQuestionIds: string[] = [];

  for (const q of mcqQuestions) {
    const picked = selectedAnswers[q.id];
    if (typeof picked === 'number' && picked >= 0 && picked < q.options.length) {
      answered += 1;
      if (picked === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
        wrongQuestionIds.push(q.id);
      }
    } else {
      wrongQuestionIds.push(q.id);
    }
  }

  const unanswered = Math.max(0, total - answered);
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  let bandLabelSi = 'නැවත පුහුණු වන්න';
  let bandLabelEn = 'Keep Practicing';
  if (percentage >= 75) {
    bandLabelSi = 'විශිෂ්ටයි — A සාමාර්ථ මට්ටම';
    bandLabelEn = 'Distinction Level (A)';
  } else if (percentage >= 65) {
    bandLabelSi = 'ඉතා හොඳයි — B සාමාර්ථ මට්ටම';
    bandLabelEn = 'Very Good (B)';
  } else if (percentage >= 50) {
    bandLabelSi = 'හොඳයි — C සාමාර්ථ මට්ටම';
    bandLabelEn = 'Credit Level (C)';
  } else if (percentage >= 35) {
    bandLabelSi = 'සාමාන්‍යයි — S සාමාර්ථ මට්ටම';
    bandLabelEn = 'Pass Level (S)';
  }

  return {
    total,
    answered,
    correct,
    wrong,
    unanswered,
    percentage,
    bandLabelSi,
    bandLabelEn,
    wrongQuestionIds,
  };
}

export function filterLessons(
  lessons: ExploreLesson[],
  options: {
    subject?: ScienceSubject;
    grade?: OLGrade | 'All';
    search?: string;
    examFocusOnly?: boolean;
  }
): ExploreLesson[] {
  const q = (options.search || '').trim().toLowerCase();
  return lessons
    .filter((lesson) => {
      if (options.subject && lesson.subject !== options.subject) return false;
      if (options.grade && options.grade !== 'All' && lesson.grade !== options.grade) return false;
      if (options.examFocusOnly && !lesson.isExamFocus) return false;
      if (!q) return true;
      const hay = [
        lesson.titleEn,
        lesson.titleSi,
        lesson.summarySi,
        lesson.explanationSi,
        `unit ${lesson.unitNumber}`,
        `ඒකකය ${lesson.unitNumber}`,
        ...lesson.definitions.flatMap((d) => [d.termEn, d.termSi, d.definitionSi]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    })
    .sort((a, b) => {
      if (a.grade !== b.grade) return a.grade === 'Grade 10' ? -1 : 1;
      return a.unitNumber - b.unitNumber;
    });
}

export function filterQuestions(
  questions: ExploreQuestion[],
  options: {
    subject?: ScienceSubject;
    grade?: OLGrade | 'All';
    type?: 'mcq' | 'practice' | 'all';
    unitNumber?: number | 'All';
  }
): ExploreQuestion[] {
  return questions.filter((item) => {
    if (options.subject && item.subject !== options.subject) return false;
    if (options.grade && options.grade !== 'All' && item.grade !== options.grade) return false;
    if (options.type && options.type !== 'all' && item.questionType !== options.type) return false;
    if (options.unitNumber && options.unitNumber !== 'All' && item.unitNumber !== options.unitNumber) {
      return false;
    }
    return true;
  });
}

export function mergeBaselineAndCustomLessons(
  baseline: ExploreLesson[],
  custom: ExploreLesson[]
): ExploreLesson[] {
  const byId = new Map<string, ExploreLesson>();
  for (const item of baseline) {
    byId.set(item.id, item);
  }
  for (const item of custom) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values()).sort((a, b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    if (a.grade !== b.grade) return a.grade === 'Grade 10' ? -1 : 1;
    return a.unitNumber - b.unitNumber;
  });
}

export function mergeBaselineAndCustomQuestions(
  baseline: ExploreQuestion[],
  custom: ExploreQuestion[]
): ExploreQuestion[] {
  const byId = new Map<string, ExploreQuestion>();
  for (const item of baseline) {
    byId.set(item.id, item);
  }
  for (const item of custom) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values()).sort((a, b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    if (a.grade !== b.grade) return a.grade === 'Grade 10' ? -1 : 1;
    return a.unitNumber - b.unitNumber;
  });
}

export function validateMcqDraft(draft: {
  questionSi: string;
  options: string[];
  correctIndex: number;
}): string | null {
  if (draft.questionSi.trim().length < 5) {
    return 'Question text must be at least 5 characters.';
  }
  const cleanOptions = draft.options.map((o) => o.trim()).filter(Boolean);
  if (cleanOptions.length < 2) {
    return 'Provide at least 2 answer options for an MCQ question.';
  }
  if (draft.correctIndex < 0 || draft.correctIndex >= cleanOptions.length) {
    return 'Select a valid correct option index.';
  }
  return null;
}

export function extractSyllabusCounts(lessons: ExploreLesson[]): {
  total: number;
  grade10: number;
  grade11: number;
  bySubject: Record<ScienceSubject, { total: number; grade10: number; grade11: number }>;
} {
  const bySubject: Record<ScienceSubject, { total: number; grade10: number; grade11: number }> = {
    biology: { total: 0, grade10: 0, grade11: 0 },
    chemistry: { total: 0, grade10: 0, grade11: 0 },
    physics: { total: 0, grade10: 0, grade11: 0 },
  };
  let grade10 = 0;
  let grade11 = 0;
  for (const l of lessons) {
    bySubject[l.subject].total += 1;
    if (l.grade === 'Grade 10') {
      grade10 += 1;
      bySubject[l.subject].grade10 += 1;
    } else {
      grade11 += 1;
      bySubject[l.subject].grade11 += 1;
    }
  }
  return { total: lessons.length, grade10, grade11, bySubject };
}
