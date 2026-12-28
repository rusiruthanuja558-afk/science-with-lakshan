export type GradeOption =
  | 'Grade 6'
  | 'Grade 7'
  | 'Grade 8'
  | 'Grade 9'
  | 'Grade 10'
  | 'Grade 11'
  | 'Paper Class';

export type ClassType = 'physical' | 'online';

export type RegistrationStatus = 'pending' | 'approved' | 'rejected';

export type AnnouncementCategory =
  | 'New Class'
  | 'Exam Notice'
  | 'New Lesson'
  | 'New PDF'
  | 'Schedule Change'
  | 'Important';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  mobile?: string;
  school?: string;
  grade?: string;
  role: 'student' | 'admin';
  accessApproved: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentRecord {
  uid: string;
  fullName: string;
  email: string;
  mobile?: string;
  school?: string;
  grade: string;
  enrolledClassIds?: string[];
  hasPhysicalAccess: boolean;
  hasOnlineAccess: boolean;
  hasTutesAccess: boolean;
  updatedAt?: unknown;
}

export interface ScienceClass {
  id: string;
  title: string;
  grade: GradeOption;
  classType: ClassType;
  medium: string;
  location: string;
  day: string;
  startTime: string;
  endTime: string;
  groupLabel?: string;
  description?: string;
  feeLkr?: number;
  isActive: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ZoomLink {
  id: string;
  classId: string;
  className: string;
  grade: string;
  meetingUrl: string;
  meetingId?: string;
  passcode?: string;
  scheduleNote?: string;
  updatedAt?: unknown;
}

export interface Registration {
  id: string;
  userId: string;
  fullName: string;
  mobile: string;
  email: string;
  school: string;
  grade: GradeOption;
  classType: ClassType;
  preferredClassId?: string;
  preferredClassName: string;
  additionalInfo?: string;
  status: RegistrationStatus;
  adminNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TuteResource {
  id: string;
  title: string;
  lessonName: string;
  grade: string;
  category: string;
  description?: string;
  storagePath?: string;
  downloadUrl: string;
  uploadDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RecordedVideo {
  id: string;
  title: string;
  grade: string;
  category: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface YoutubeVideo {
  id: string;
  title: string;
  description?: string;
  youtubeUrl: string;
  youtubeId: string;
  grade: string;
  category: string;
  publishedAt: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TimetableEntry {
  id: string;
  className: string;
  grade: string;
  day: string;
  startTime: string;
  endTime: string;
  classType: ClassType;
  locationOrPlatform: string;
  sortOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  category: AnnouncementCategory;
  grade: string;
  isImportant: boolean;
  publishedAt: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  message: string;
  createdAt?: unknown;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  registrationId?: string;
  className: string;
  amountLkr: number;
  currency: 'LKR';
  gateway: 'payhere';
  status: 'pending_integration' | 'pending' | 'verified' | 'failed';
  orderId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ScienceSubject = 'biology' | 'chemistry' | 'physics';
export type OLGrade = 'Grade 10' | 'Grade 11';
export type ExploreQuestionType = 'mcq' | 'practice';

export interface ExploreDefinition {
  termEn: string;
  termSi: string;
  definitionSi: string;
}

export interface ExploreLesson {
  id: string;
  subject: ScienceSubject;
  grade: OLGrade;
  unitNumber: number;
  titleEn: string;
  titleSi: string;
  summarySi: string;
  explanationSi: string;
  definitions: ExploreDefinition[];
  diagramSvgKey?: string;
  diagramUrl?: string;
  diagramCaptionSi?: string;
  videoUrl?: string;
  pdfUrl?: string;
  isExamFocus: boolean;
  isOfficialBaseline?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExploreQuestion {
  id: string;
  subject: ScienceSubject;
  grade: OLGrade;
  unitNumber: number;
  questionType: ExploreQuestionType;
  questionSi: string;
  options: string[];
  correctIndex: number;
  explanationSi: string;
  answerGuideSi: string;
  isOfficialBaseline?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SubjectMeta {
  id: ScienceSubject;
  titleEn: string;
  titleSi: string;
  taglineSi: string;
  overviewSi: string;
  accentHex: string;
  accentLightClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  accentBadgeBgClass: string;
  route: string;
}

export interface WebsiteSettings {
  siteName: string;
  tagline: string;
  teacherName: string;
  qualifications: string;
  university: string;
  subject: string;
  medium: string;
  aboutEnglish: string;
  aboutSinhala: string;
  onlineOverview: string;
  whatsappNumber: string;
  facebookName: string;
  facebookUrl: string;
  tiktokName: string;
  tiktokUrl: string;
  logoUrl: string;
  heroPhotoUrl: string;
  aboutPhotoUrl: string;
  promoPosterUrl: string;
  promoPdfUrl: string;
  paymentGatewayConfigured: boolean;
  studentLoginEnabled: boolean;
  updatedAt?: unknown;
}

export const CLIENT_ASSETS = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_10.22.28_PM__1__59389d0e.jpeg',
  teacherAboutPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_10.19.42_PM_ea6990d5.jpeg',
  teacherHeroPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_10.15.50_PM_c5cb1c06.jpeg',
  classPosterImage: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_9.53.10_PM_73b10f52.jpeg',
  classAdPdf: '/assets/aistudio/14289_06150e4b.pdf',
} as const;

export const GRADE_OPTIONS: GradeOption[] = [
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Paper Class',
];

export const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = [
  'New Class',
  'Exam Notice',
  'New Lesson',
  'New PDF',
  'Schedule Change',
  'Important',
];

export const ADMIN_BOOTSTRAP_EMAIL = 'thanujarusiru3@gmail.com';

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
  siteName: 'SCIENCE WITH LAKSHAN',
  tagline: 'Powered by Knowledge. Inspired by Science.',
  teacherName: 'Lakshan Hettiarachchi',
  qualifications: 'B.Sc. (Microbiology, Chemistry, Zoology)',
  university: 'University of Sri Jayewardenepura',
  subject: 'Ordinary Level Science',
  medium: 'Sinhala Medium',
  aboutEnglish:
    'Lakshan Hettiarachchi holds a Bachelor of Science (B.Sc.) degree in Microbiology, Chemistry, and Zoology from the University of Sri Jayewardenepura. Through Science with Lakshan, students follow a structured Ordinary Level (O/L) Science curriculum in Sinhala medium built around clear theory explanations, unit revisions, practical understanding, and full question paper discussions.',
  aboutSinhala:
    'ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලයෙන් ක්ෂුද්‍රජීව විද්‍යාව, රසායන විද්‍යාව සහ සත්ත්ව විද්‍යාව (B.Sc. — Microbiology, Chemistry, Zoology) උපාධිය ලැබූ ලක්ෂාන් හෙට්ටිආරච්චි විසින් මෙහෙයවනු ලබන සිංහල මාධ්‍ය සාමාන්‍ය පෙළ විද්‍යාව පන්ති. සිද්ධාන්ත සියල්ල පැහැදිලිව ඉගැන්වීම, සෑම ඒකකයක් අවසානයේම පුනරීක්ෂණ පැවැත්වීම, ප්‍රායෝගික ක්‍රියාකාරකම් සහ සම්පූර්ණ ප්‍රශ්න පත්‍ර සාකච්ඡාව මගින් විද්‍යාව හරි පාරෙන්, හරි විදිහට ඉගෙන ගන්න.',
  onlineOverview:
    'Live interactive Sinhala medium O/L Science lessons conducted via Zoom. Meeting links and lesson recordings are protected and released exclusively to approved registered students through the Student Dashboard.',
  whatsappNumber: '0770154169',
  facebookName: 'Lakshan Hettiarachchi',
  facebookUrl: '',
  tiktokName: 'Lakshan Hettiarachchi',
  tiktokUrl: '',
  logoUrl: CLIENT_ASSETS.logo,
  heroPhotoUrl: CLIENT_ASSETS.teacherHeroPhoto,
  aboutPhotoUrl: CLIENT_ASSETS.teacherAboutPhoto,
  promoPosterUrl: CLIENT_ASSETS.classPosterImage,
  promoPdfUrl: CLIENT_ASSETS.classAdPdf,
  paymentGatewayConfigured: false,
  studentLoginEnabled: false,
};

/**
 * Verified schedules transcribed strictly from the client-provided official poster image
 * and PDF advertisement (never fabricated). Used only to display the poster summary and
 * for the Admin Dashboard's optional one-click import into live Firestore collections.
 */
export interface PosterScheduleItem {
  grade: GradeOption;
  institute: string;
  day: string;
  startTime: string;
  endTime: string;
  groupLabel?: string;
  classType: ClassType;
  sourceLabel: string;
}

export const VERIFIED_POSTER_SCHEDULES: PosterScheduleItem[] = [
  // From client poster WhatsApp_Image_2026-12-28_at_9.53.10_PM_73b10f52.jpeg (Panhinda Haggalla)
  {
    grade: 'Grade 9',
    institute: 'පන්හිඳ උසස් අධ්‍යාපන ආයතනය, හග්ගල්ල',
    day: 'Tuesday',
    startTime: '4:00 PM',
    endTime: '6:30 PM',
    groupLabel: 'Group 1',
    classType: 'physical',
    sourceLabel: 'Official Poster',
  },
  {
    grade: 'Grade 9',
    institute: 'පන්හිඳ උසස් අධ්‍යාපන ආයතනය, හග්ගල්ල',
    day: 'Thursday',
    startTime: '6:00 PM',
    endTime: '8:30 PM',
    groupLabel: 'Group 2',
    classType: 'physical',
    sourceLabel: 'Official Poster',
  },
  {
    grade: 'Grade 10',
    institute: 'පන්හිඳ උසස් අධ්‍යාපන ආයතනය, හග්ගල්ල',
    day: 'Tuesday',
    startTime: '6:00 PM',
    endTime: '9:00 PM',
    groupLabel: 'Group 1',
    classType: 'physical',
    sourceLabel: 'Official Poster',
  },
  {
    grade: 'Grade 10',
    institute: 'පන්හිඳ උසස් අධ්‍යාපන ආයතනය, හග්ගල්ල',
    day: 'Saturday',
    startTime: '5:00 PM',
    endTime: '8:00 PM',
    groupLabel: 'Group 2',
    classType: 'physical',
    sourceLabel: 'Official Poster',
  },
  {
    grade: 'Grade 11',
    institute: 'පන්හිඳ උසස් අධ්‍යාපන ආයතනය, හග්ගල්ල',
    day: 'Saturday',
    startTime: '1:30 PM',
    endTime: '5:00 PM',
    classType: 'physical',
    sourceLabel: 'Official Poster',
  },
  // From client PDF 14289_06150e4b.pdf (ISM Nittambuwa)
  {
    grade: 'Grade 6',
    institute: 'ISM නිට්ටඹුව',
    day: 'Saturday',
    startTime: '7:15 AM',
    endTime: '9:15 AM',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 7',
    institute: 'ISM නිට්ටඹුව',
    day: 'Saturday',
    startTime: '9:15 AM',
    endTime: '11:15 AM',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 8',
    institute: 'ISM නිට්ටඹුව',
    day: 'Saturday',
    startTime: '11:15 AM',
    endTime: '1:15 PM',
    groupLabel: 'Session 1',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 8',
    institute: 'ISM නිට්ටඹුව',
    day: 'Friday',
    startTime: '5:00 PM',
    endTime: '7:00 PM',
    groupLabel: 'Session 2',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 9',
    institute: 'ISM නිට්ටඹුව',
    day: 'Tuesday',
    startTime: '3:00 PM',
    endTime: '5:30 PM',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 10',
    institute: 'ISM නිට්ටඹුව',
    day: 'Sunday',
    startTime: '4:00 PM',
    endTime: '7:00 PM',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Grade 11',
    institute: 'ISM නිට්ටඹුව',
    day: 'Sunday',
    startTime: '1:00 PM',
    endTime: '4:00 PM',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
  {
    grade: 'Paper Class',
    institute: 'ISM නිට්ටඹුව',
    day: 'Sunday',
    startTime: '8:30 AM',
    endTime: '12:30 PM',
    groupLabel: 'Grade 11 Paper',
    classType: 'physical',
    sourceLabel: 'Official PDF Ad',
  },
];
