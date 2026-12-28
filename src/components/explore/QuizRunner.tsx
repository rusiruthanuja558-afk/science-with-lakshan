import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, RotateCcw, XCircle } from 'lucide-react';
import { ExploreQuestion } from '../../types/platform';
import { evaluateQuizAnswers } from '../../utils/quizLogic';

interface QuizRunnerProps {
  questions: ExploreQuestion[];
  accentBadgeClass: string;
}

export function QuizRunner({ questions, accentBadgeClass }: QuizRunnerProps) {
  const mcqQuestions = useMemo(
    () => questions.filter((q) => q.questionType === 'mcq' && q.options.length >= 2),
    [questions]
  );

  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(
    () => evaluateQuizAnswers(mcqQuestions, selected),
    [mcqQuestions, selected]
  );

  if (mcqQuestions.length === 0) {
    return (
      <div className="edu-card rounded-2xl p-8 text-center">
        <p className="text-sm font-semibold text-[#183153]">
          No MCQ questions available for this filter yet.
        </p>
        <p className="text-xs text-[#64748B] mt-1">
          Select &ldquo;All Grades&rdquo; or wait for the teacher to add new questions from the Admin Dashboard.
        </p>
      </div>
    );
  }

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Progress & Submit Bar */}
      <div className="edu-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="tabular-nums">
          <p className="text-xs text-[#64748B]">Interactive MCQ Quiz · O/L Sinhala Medium</p>
          <p className="text-base font-bold text-[#183153] mt-0.5">
            {submitted
              ? `Score: ${result.correct} / ${result.total} (${result.percentage}%)`
              : `Answered: ${result.answered} / ${result.total}`}
          </p>
          {submitted && (
            <p className="text-xs font-semibold text-[#2196D2] mt-1 font-sinhala">
              {result.bandLabelSi} · {result.bandLabelEn}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className={`px-5 py-2.5 rounded-xl text-white text-sm font-semibold ${accentBadgeClass}`}
            >
              Submit Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
            >
              <RotateCcw className="w-4 h-4 text-[#2196D2]" />
              Try Again
            </button>
          )}
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {mcqQuestions.map((q, index) => {
          const picked = selected[q.id];
          const isCorrect = submitted && picked === q.correctIndex;
          const isWrong = submitted && typeof picked === 'number' && picked !== q.correctIndex;

          return (
            <article
              key={q.id}
              className="edu-card rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <p className="text-xs text-[#64748B] tabular-nums">
                  Question {index + 1} · {q.grade} · Unit {String(q.unitNumber).padStart(2, '0')}
                </p>
                <h3 className="text-base font-bold text-[#183153] font-sinhala leading-relaxed">
                  {q.questionSi}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((option, optIdx) => {
                  const chosen = picked === optIdx;
                  const optionCorrect = submitted && optIdx === q.correctIndex;
                  const optionWrong = submitted && chosen && optIdx !== q.correctIndex;

                  let classes =
                    'border-[#DDF2FF] bg-[#F0F9FF]/60 text-[#183153] hover:border-[#2196D2]';
                  if (chosen && !submitted) {
                    classes = 'border-[#2196D2] bg-[#DDF2FF]/70 text-[#183153] ring-1 ring-[#2196D2] font-semibold';
                  } else if (optionCorrect) {
                    classes = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                  } else if (optionWrong) {
                    classes = 'border-red-400 bg-red-50 text-red-900';
                  }

                  return (
                    <button
                      key={`${q.id}-opt-${optIdx}`}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      disabled={submitted}
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-sinhala flex items-center justify-between gap-2 transition-colors ${classes}`}
                    >
                      <span>
                        <span className="font-mono text-xs text-[#64748B] mr-2">
                          ({optIdx + 1})
                        </span>
                        {option}
                      </span>
                      {optionCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {optionWrong && <XCircle className="w-4 h-4 text-red-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-sinhala leading-relaxed border ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                      : isWrong
                      ? 'bg-red-50/70 border-red-200 text-red-900'
                      : 'bg-amber-50/70 border-amber-200 text-amber-900'
                  }`}
                >
                  <p className="font-semibold mb-1">
                    {isCorrect
                      ? 'නිවැරදියි!'
                      : isWrong
                      ? 'වැරදියි — නිවැරදි පිළිතුර ඉහත සලකුණු කර ඇත.'
                      : 'පිළිතුරක් තෝරා නැත — නිවැරදි පිළිතුර ඉහත සලකුණු කර ඇත.'}
                  </p>
                  {q.explanationSi && <p>{q.explanationSi}</p>}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface PracticeListProps {
  questions: ExploreQuestion[];
}

export function PracticeQuestionsList({ questions }: PracticeListProps) {
  const practiceItems = useMemo(
    () => questions.filter((q) => q.questionType === 'practice'),
    [questions]
  );
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  if (practiceItems.length === 0) {
    return (
      <div className="edu-card rounded-2xl p-8 text-center">
        <p className="text-sm font-semibold text-[#183153]">
          No practice questions available for this filter yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {practiceItems.map((q, idx) => {
        const isOpen = Boolean(openIds[q.id]);
        return (
          <article key={q.id} className="edu-card rounded-2xl p-5 sm:p-6 space-y-3">
            <p className="text-xs text-[#64748B] tabular-nums">
              Practice {idx + 1} · {q.grade} · Unit {String(q.unitNumber).padStart(2, '0')}
            </p>
            <h3 className="text-base font-bold text-[#183153] font-sinhala leading-relaxed">
              {q.questionSi}
            </h3>
            <button
              type="button"
              onClick={() => setOpenIds((prev) => ({ ...prev, [q.id]: !isOpen }))}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2196D2] hover:text-[#183153]"
            >
              {isOpen ? 'Hide Answer Guide' : 'Show Answer Guide (පිළිතුරු මාර්ගෝපදේශය)'}
              {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {isOpen && q.answerGuideSi && (
              <div className="mt-2 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] p-4 text-sm text-[#183153] font-sinhala whitespace-pre-line leading-relaxed">
                {q.answerGuideSi}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
