import {
  Announcement,
  ExploreLesson,
  ScienceClass,
  ScienceSubject,
  YoutubeVideo,
} from '../types/platform';

export type SearchResultCategory = 'lesson' | 'topic' | 'resource' | 'announcement' | 'class';

export interface SearchResultItem {
  id: string;
  category: SearchResultCategory;
  categoryLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  to: string;
  subject?: ScienceSubject;
  badgeText?: string;
  keywords?: string;
}

export const STATIC_SEARCH_TOPICS: SearchResultItem[] = [
  {
    id: 'topic-explore',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Explore Science Hub',
    subtitle: 'Biology, Chemistry & Physics · 35 Official NIE Units',
    description:
      'Browse the complete Sri Lankan O/L Science syllabus with Sinhala explanations, labeled diagrams, definitions, MCQ quizzes, and exam prep.',
    to: '/explore-science',
    keywords: 'explore science syllabus nie grade 10 11 විද්‍යාව විෂය නිර්දේශය',
  },
  {
    id: 'topic-biology',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Biology',
    subtitle: 'ජීව විද්‍යාව',
    description:
      'Cells, living tissues, photosynthesis, genetics, human biological processes, biosphere, and biotechnology for O/L students.',
    to: '/explore-science/biology',
    subject: 'biology',
    keywords: 'biology bio cell photosynthesis genetics human body tissue ජීව විද්‍යාව සෛලය ප්‍රභාසංශ්ලේෂණය',
  },
  {
    id: 'topic-chemistry',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Chemistry',
    subtitle: 'රසායන විද්‍යාව',
    description:
      'Structure of matter, chemical bonds, mole calculations, reaction rates, mixtures, metal extraction, environmental and organic chemistry.',
    to: '/explore-science/chemistry',
    subject: 'chemistry',
    keywords: 'chemistry atom bond mole organic reaction acid රසායන විද්‍යාව පරමාණු බන්ධන මවුල',
  },
  {
    id: 'topic-physics',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Physics',
    subtitle: 'භෞතික විද්‍යාව',
    description:
      'Motion, Newton’s laws, friction, work & energy, waves, optics, electricity, magnetism, electronics, and space observation.',
    to: '/explore-science/physics',
    subject: 'physics',
    keywords: 'physics motion force energy electricity waves light optics භෞතික විද්‍යාව චලිතය විද්‍යුතය බලය',
  },
  {
    id: 'topic-diagrams',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Biology Diagrams',
    subtitle: 'Plant & Animal Cell, Photosynthesis',
    description: 'Labeled Sinhala & English scientific SVG diagrams for quick visual revision.',
    to: '/explore-science/biology?tab=diagrams',
    subject: 'biology',
    keywords: 'diagram svg cell chloroplast photosynthesis රූප සටහන්',
  },
  {
    id: 'topic-chem-diagrams',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Chemistry Diagrams',
    subtitle: 'Atomic Structure & Chemical Bonding',
    description: 'Interactive textbook-style diagrams showing electron shells, ionic, and covalent bonding.',
    to: '/explore-science/chemistry?tab=diagrams',
    subject: 'chemistry',
    keywords: 'diagram atomic structure bonding electron shells පරමාණුක ව්‍යුහය රූප සටහන්',
  },
  {
    id: 'topic-phy-diagrams',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Physics Diagrams',
    subtitle: 'Velocity-Time Graph & Circuit Diagrams',
    description: 'Clear labeled physics graphs and electrical circuit illustrations for O/L exams.',
    to: '/explore-science/physics?tab=diagrams',
    subject: 'physics',
    keywords: 'diagram graph velocity circuit physics ප්‍රස්තාර පරිපථ රූප සටහන්',
  },
  {
    id: 'topic-mcq-bio',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Biology MCQ Quiz',
    subtitle: 'Interactive Practice with Explanations',
    description: 'Test your Biology knowledge with instant scoring and Sinhala answer explanations.',
    to: '/explore-science/biology?tab=quiz',
    subject: 'biology',
    keywords: 'quiz mcq test biology exam ප්‍රශ්නාවලි',
  },
  {
    id: 'topic-mcq-chem',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Chemistry MCQ Quiz',
    subtitle: 'Interactive Practice with Explanations',
    description: 'Practice Chemistry MCQs and review your O/L grade band instantly.',
    to: '/explore-science/chemistry?tab=quiz',
    subject: 'chemistry',
    keywords: 'quiz mcq test chemistry exam ප්‍රශ්නාවලි',
  },
  {
    id: 'topic-mcq-phy',
    category: 'topic',
    categoryLabel: 'Science Topics',
    title: 'Physics MCQ Quiz',
    subtitle: 'Interactive Practice with Explanations',
    description: 'Solve Physics multiple-choice questions with step-by-step explanations.',
    to: '/explore-science/physics?tab=quiz',
    subject: 'physics',
    keywords: 'quiz mcq test physics exam ප්‍රශ්නාවලි',
  },
];

export const STATIC_SEARCH_RESOURCES: SearchResultItem[] = [
  {
    id: 'res-lessons',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'All O/L Science Lessons',
    subtitle: '35 Verified Syllabus Units',
    description: 'Browse, filter, and open every Grade 10 and Grade 11 lesson card in one place.',
    to: '/lessons',
    keywords: 'lessons units grade 10 grade 11 පාඩම්',
  },
  {
    id: 'res-hub',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Learning Resources Hub',
    subtitle: 'Tutes, Videos, Flyers & Schedules',
    description: 'Access all PDF notes, video lessons, YouTube library, class timetables, and official flyers.',
    to: '/resources',
    keywords: 'resources learning materials notes pdf videos flyer සම්පත්',
  },
  {
    id: 'res-tutes',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'PDF Tutes & Notes',
    subtitle: 'Lesson Notes & Revision Sheets',
    description: 'View official lesson PDFs, revision sheets, and paper discussions for O/L Science.',
    to: '/tutes',
    keywords: 'pdf tutes notes worksheets paper නිබන්ධන සටහන්',
  },
  {
    id: 'res-videos',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Recorded Video Lessons',
    subtitle: 'Revision & Lesson Replays',
    description: 'Information on recorded Science lessons organized by grade and syllabus topic.',
    to: '/videos',
    keywords: 'recorded video lessons replay වීඩියෝ පාඩම්',
  },
  {
    id: 'res-youtube',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'YouTube Video Library',
    subtitle: 'Free Public Lessons',
    description: 'Watch free public Science lessons published on YouTube by Lakshan Hettiarachchi.',
    to: '/youtube',
    keywords: 'youtube free videos watch public lessons',
  },
  {
    id: 'res-timetable',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Class Timetable',
    subtitle: 'Weekly Physical & Online Schedule',
    description: 'Check weekly schedules for Grades 6–11 and Grade 11 Paper Class.',
    to: '/timetable',
    keywords: 'timetable schedule days times panhinda ism nittambuwa haggalla කාලසටහන',
  },
  {
    id: 'res-physical',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Physical Classes',
    subtitle: 'In-Person Institutes',
    description: 'Classroom theory lessons, practical discussions, and paper classes at partner institutes.',
    to: '/physical-classes',
    keywords: 'physical classes panhinda ism nittambuwa haggalla hall class',
  },
  {
    id: 'res-online',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Online Classes (Zoom)',
    subtitle: 'Live Interactive Sinhala Medium Sessions',
    description: 'Details about live Zoom classes for Ordinary Level Science students.',
    to: '/online-classes',
    keywords: 'online zoom live class',
  },
  {
    id: 'res-register',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Class Registration',
    subtitle: 'Apply for Physical or Online Batches',
    description: 'Register directly for Sinhala medium Ordinary Level Science classes.',
    to: '/register',
    keywords: 'register join enroll apply class ලියාපදිංචි',
  },
  {
    id: 'res-about',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'About Teacher — Lakshan Hettiarachchi',
    subtitle: 'B.Sc. (Microbiology, Chemistry, Zoology) · USJP',
    description: 'Academic qualifications, teaching background, and educational approach.',
    to: '/about',
    keywords: 'about teacher lakshan hettiarachchi degree university jayewardenepura',
  },
  {
    id: 'res-announcements',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Class Announcements',
    subtitle: 'Notices & Exam Updates',
    description: 'Latest official class notices, schedule updates, and examination reminders.',
    to: '/announcements',
    keywords: 'announcements notices news updates දැන්වීම්',
  },
  {
    id: 'res-contact',
    category: 'resource',
    categoryLabel: 'Learning Resources',
    title: 'Contact & WhatsApp',
    subtitle: 'WhatsApp 0770154169',
    description: 'Get in touch directly on WhatsApp or send an inquiry message to the teacher.',
    to: '/contact',
    keywords: 'contact whatsapp phone message inquiry සම්බන්ධ',
  },
];

const SUBJECT_LABEL_MAP: Record<ScienceSubject, string> = {
  biology: 'Biology',
  chemistry: 'Chemistry',
  physics: 'Physics',
};

function scoreMatch(item: SearchResultItem, query: string): number {
  const titleLower = item.title.toLowerCase();
  const subLower = (item.subtitle || '').toLowerCase();
  const descLower = item.description.toLowerCase();
  const kwLower = (item.keywords || '').toLowerCase();

  let score = 0;
  if (titleLower === query || subLower === query) score += 100;
  if (titleLower.startsWith(query) || subLower.startsWith(query)) score += 60;
  if (titleLower.includes(query)) score += 45;
  if (subLower.includes(query)) score += 40;
  if (kwLower.includes(query)) score += 25;
  if (descLower.includes(query)) score += 15;

  // Multi-word partial boost
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const combined = `${titleLower} ${subLower} ${descLower} ${kwLower}`;
    if (tokens.every((t) => combined.includes(t))) {
      score += 35;
    }
  }

  return score;
}

export function searchPlatformContent(
  query: string,
  sources: {
    lessons: ExploreLesson[];
    announcements?: Announcement[];
    youtubeVideos?: YoutubeVideo[];
    classes?: ScienceClass[];
  },
  options?: { limit?: number }
): SearchResultItem[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  const lessonItems: SearchResultItem[] = sources.lessons.map((lesson) => ({
    id: `lesson-${lesson.id}`,
    category: 'lesson',
    categoryLabel: 'Lessons',
    title: lesson.titleEn,
    subtitle: lesson.titleSi,
    description: lesson.summarySi,
    to: `/explore-science/${lesson.subject}?lesson=${encodeURIComponent(lesson.id)}`,
    subject: lesson.subject,
    badgeText: `${SUBJECT_LABEL_MAP[lesson.subject]} · ${lesson.grade} · Unit ${String(
      lesson.unitNumber
    ).padStart(2, '0')}`,
    keywords: [
      lesson.subject,
      lesson.grade,
      `unit ${lesson.unitNumber}`,
      `ඒකකය ${lesson.unitNumber}`,
      lesson.explanationSi,
      ...lesson.definitions.flatMap((d) => [d.termEn, d.termSi, d.definitionSi]),
    ].join(' '),
  }));

  const ytItems: SearchResultItem[] = (sources.youtubeVideos || []).map((yt) => ({
    id: `yt-${yt.id}`,
    category: 'resource',
    categoryLabel: 'YouTube Video',
    title: yt.title,
    subtitle: `${yt.grade} · ${yt.category}`,
    description: yt.description || 'Free public YouTube Science lesson.',
    to: '/youtube',
    keywords: `youtube video ${yt.grade} ${yt.category}`,
  }));

  const announcementItems: SearchResultItem[] = (sources.announcements || []).map((ann) => ({
    id: `ann-${ann.id}`,
    category: 'announcement',
    categoryLabel: 'Announcements',
    title: ann.title,
    subtitle: `${ann.category} · ${ann.grade}`,
    description: ann.body,
    to: '/announcements',
    keywords: `announcement notice ${ann.category} ${ann.grade}`,
  }));

  const classItems: SearchResultItem[] = (sources.classes || [])
    .filter((c) => c.isActive)
    .map((cls) => ({
      id: `cls-${cls.id}`,
      category: 'class',
      categoryLabel: 'Classes',
      title: cls.title,
      subtitle: `${cls.grade} · ${cls.classType === 'online' ? 'Online Zoom' : cls.location}`,
      description: `${cls.day} ${cls.startTime} – ${cls.endTime}${cls.description ? ` · ${cls.description}` : ''}`,
      to: cls.classType === 'online' ? '/online-classes' : '/physical-classes',
      keywords: `${cls.grade} ${cls.location} ${cls.day} ${cls.classType}`,
    }));

  const pool = [
    ...STATIC_SEARCH_TOPICS,
    ...lessonItems,
    ...STATIC_SEARCH_RESOURCES,
    ...ytItems,
    ...announcementItems,
    ...classItems,
  ];

  const scored = pool
    .map((item) => ({ item, score: scoreMatch(item, cleanQuery) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.title.localeCompare(b.item.title);
    });

  const limit = options?.limit ?? 24;
  return scored.slice(0, limit).map((entry) => entry.item);
}
