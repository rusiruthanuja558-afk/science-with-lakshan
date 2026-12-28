import assert from 'node:assert/strict';
import test from 'node:test';
import { OL_SYLLABUS_LESSONS } from '../data/olScienceSyllabus';
import { searchPlatformContent } from './siteSearch';

test('searchPlatformContent returns empty array for blank query', () => {
  const results = searchPlatformContent('   ', { lessons: OL_SYLLABUS_LESSONS });
  assert.deepEqual(results, []);
});

test('searchPlatformContent matches English lesson title and deep-links to exact unit', () => {
  const results = searchPlatformContent('Photosynthesis', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(results.length > 0);
  const topLesson = results.find((r) => r.category === 'lesson');
  assert.ok(topLesson);
  assert.equal(topLesson.title, 'Photosynthesis');
  assert.equal(topLesson.to, '/explore-science/biology?lesson=bio-g11-u02');
});

test('searchPlatformContent matches Sinhala lesson title and definitions', () => {
  const results = searchPlatformContent('ප්‍රභාසංශ්ලේෂණය', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(results.some((r) => r.id === 'lesson-bio-g11-u02'));

  const enzymeResults = searchPlatformContent('එන්සයිම', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(enzymeResults.some((r) => r.id === 'lesson-bio-g10-u01'));
});

test('searchPlatformContent matches learning resources, topics, and live announcements', () => {
  const resResults = searchPlatformContent('timetable', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(resResults.some((r) => r.to === '/timetable'));

  const topicResults = searchPlatformContent('chemistry', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(topicResults.some((r) => r.to === '/explore-science/chemistry'));

  const annResults = searchPlatformContent('scholarship', {
    lessons: OL_SYLLABUS_LESSONS,
    announcements: [
      {
        id: 'ann-1',
        title: 'Scholarship Revision Seminar',
        body: 'Special revision seminar announced for Sunday.',
        category: 'Important',
        grade: 'Grade 11',
        isImportant: true,
        publishedAt: '2026-12-28',
      },
    ],
  });
  assert.ok(annResults.some((r) => r.id === 'ann-ann-1'));
});

test('searchPlatformContent matches multi-word queries and respects limit', () => {
  const results = searchPlatformContent('atomic structure', { lessons: OL_SYLLABUS_LESSONS });
  assert.ok(results.some((r) => r.title === 'Structure of Matter'));

  const limited = searchPlatformContent('grade', { lessons: OL_SYLLABUS_LESSONS }, { limit: 5 });
  assert.equal(limited.length, 5);
});
