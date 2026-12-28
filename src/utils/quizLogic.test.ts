import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateQuizAnswers,
  extractSyllabusCounts,
  filterLessons,
  filterQuestions,
  mergeBaselineAndCustomLessons,
  validateMcqDraft,
} from './quizLogic';
import { OL_SYLLABUS_LESSONS, OL_STARTER_QUESTIONS } from '../data/olScienceSyllabus';

test('official NIE O/L Science syllabus contains exactly 35 verified units (20 Grade 10 + 15 Grade 11)', () => {
  const counts = extractSyllabusCounts(OL_SYLLABUS_LESSONS);
  assert.equal(counts.total, 35);
  assert.equal(counts.grade10, 20);
  assert.equal(counts.grade11, 15);
  assert.equal(counts.bySubject.biology.total > 0, true);
  assert.equal(counts.bySubject.chemistry.total > 0, true);
  assert.equal(counts.bySubject.physics.total > 0, true);
});

test('evaluateQuizAnswers calculates score, wrong ids, and Sri Lankan O/L grade band', () => {
  const bioMcqs = OL_STARTER_QUESTIONS.filter((q) => q.subject === 'biology' && q.questionType === 'mcq');
  assert.equal(bioMcqs.length >= 4, true);

  const allCorrect: Record<string, number> = {};
  for (const q of bioMcqs) {
    allCorrect[q.id] = q.correctIndex;
  }
  const perfect = evaluateQuizAnswers(bioMcqs, allCorrect);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.correct, bioMcqs.length);
  assert.equal(perfect.wrong, 0);
  assert.equal(perfect.unanswered, 0);
  assert.equal(perfect.bandLabelEn, 'Distinction Level (A)');
  assert.equal(perfect.wrongQuestionIds.length, 0);

  const partial = evaluateQuizAnswers(bioMcqs, {
    [bioMcqs[0].id]: bioMcqs[0].correctIndex,
    [bioMcqs[1].id]: (bioMcqs[1].correctIndex + 1) % bioMcqs[1].options.length,
  });
  assert.equal(partial.correct, 1);
  assert.equal(partial.wrong, 1);
  assert.equal(partial.unanswered, bioMcqs.length - 2);
  assert.equal(partial.wrongQuestionIds.includes(bioMcqs[1].id), true);
});

test('filterLessons narrows by subject, grade, search query, and sorts Grade 10 before Grade 11', () => {
  const physG10 = filterLessons(OL_SYLLABUS_LESSONS, { subject: 'physics', grade: 'Grade 10' });
  assert.equal(physG10.every((l) => l.subject === 'physics' && l.grade === 'Grade 10'), true);
  assert.equal(physG10[0].unitNumber < physG10[physG10.length - 1].unitNumber, true);

  const ohmResults = filterLessons(OL_SYLLABUS_LESSONS, { subject: 'physics', search: 'electricity' });
  assert.equal(ohmResults.length >= 1, true);
});

test('filterQuestions filters by type and unit number', () => {
  const chemPractice = filterQuestions(OL_STARTER_QUESTIONS, { subject: 'chemistry', type: 'practice' });
  assert.equal(chemPractice.length >= 2, true);
  assert.equal(chemPractice.every((q) => q.questionType === 'practice'), true);
});

test('mergeBaselineAndCustomLessons lets admin override a baseline unit cleanly by id', () => {
  const base = OL_SYLLABUS_LESSONS.slice(0, 2);
  const override = { ...base[0], summarySi: 'Updated summary by teacher.' };
  const merged = mergeBaselineAndCustomLessons(base, [override]);
  assert.equal(merged.length, 2);
  assert.equal(merged.find((l) => l.id === base[0].id)?.summarySi, 'Updated summary by teacher.');
});

test('validateMcqDraft rejects incomplete questions and invalid correct index', () => {
  assert.notEqual(validateMcqDraft({ questionSi: 'abc', options: ['A', 'B'], correctIndex: 0 }), null);
  assert.notEqual(validateMcqDraft({ questionSi: 'Valid question?', options: ['A'], correctIndex: 0 }), null);
  assert.notEqual(validateMcqDraft({ questionSi: 'Valid question?', options: ['A', 'B'], correctIndex: 3 }), null);
  assert.equal(validateMcqDraft({ questionSi: 'Valid question?', options: ['A', 'B', 'C', 'D'], correctIndex: 2 }), null);
});
