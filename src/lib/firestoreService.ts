import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, handleFirestoreError, OperationType, storage } from './firebase';
import {
  Announcement,
  ContactMessage,
  DEFAULT_WEBSITE_SETTINGS,
  ExploreLesson,
  ExploreQuestion,
  PaymentRecord,
  RecordedVideo,
  Registration,
  RegistrationStatus,
  ScienceClass,
  StudentRecord,
  TimetableEntry,
  TuteResource,
  UserProfile,
  VERIFIED_POSTER_SCHEDULES,
  WebsiteSettings,
  YoutubeVideo,
  ZoomLink,
} from '../types/platform';
import { sanitizeText } from '../utils/validation';

const MAX_LIST = 60;

// ------------------------------------------------------------------
// Public Reads
// ------------------------------------------------------------------
export async function fetchWebsiteSettings(): Promise<WebsiteSettings> {
  const path = 'websiteSettings/main';
  try {
    const snap = await getDoc(doc(db, 'websiteSettings', 'main'));
    if (!snap.exists()) return DEFAULT_WEBSITE_SETTINGS;
    const data = snap.data() as Partial<WebsiteSettings>;
    return {
      ...DEFAULT_WEBSITE_SETTINGS,
      ...data,
      studentLoginEnabled: Boolean(data.studentLoginEnabled),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveWebsiteSettings(settings: Partial<WebsiteSettings>): Promise<void> {
  const path = 'websiteSettings/main';
  try {
    const payload = {
      siteName: sanitizeText(settings.siteName || DEFAULT_WEBSITE_SETTINGS.siteName, 120),
      tagline: sanitizeText(settings.tagline || '', 200),
      teacherName: sanitizeText(settings.teacherName || DEFAULT_WEBSITE_SETTINGS.teacherName, 120),
      qualifications: sanitizeText(
        settings.qualifications || DEFAULT_WEBSITE_SETTINGS.qualifications,
        200
      ),
      university: sanitizeText(settings.university || DEFAULT_WEBSITE_SETTINGS.university, 160),
      subject: sanitizeText(settings.subject || DEFAULT_WEBSITE_SETTINGS.subject, 100),
      medium: sanitizeText(settings.medium || DEFAULT_WEBSITE_SETTINGS.medium, 60),
      aboutEnglish: sanitizeText(settings.aboutEnglish || '', 2000),
      aboutSinhala: sanitizeText(settings.aboutSinhala || '', 2500),
      onlineOverview: sanitizeText(settings.onlineOverview || '', 1500),
      whatsappNumber: sanitizeText(
        settings.whatsappNumber || DEFAULT_WEBSITE_SETTINGS.whatsappNumber,
        20
      ),
      facebookName: sanitizeText(settings.facebookName || 'Lakshan Hettiarachchi', 120),
      facebookUrl: sanitizeText(settings.facebookUrl || '', 500),
      tiktokName: sanitizeText(settings.tiktokName || 'Lakshan Hettiarachchi', 120),
      tiktokUrl: sanitizeText(settings.tiktokUrl || '', 500),
      logoUrl: sanitizeText(settings.logoUrl || DEFAULT_WEBSITE_SETTINGS.logoUrl, 1000),
      heroPhotoUrl: sanitizeText(
        settings.heroPhotoUrl || DEFAULT_WEBSITE_SETTINGS.heroPhotoUrl,
        1000
      ),
      aboutPhotoUrl: sanitizeText(
        settings.aboutPhotoUrl || DEFAULT_WEBSITE_SETTINGS.aboutPhotoUrl,
        1000
      ),
      promoPosterUrl: sanitizeText(
        settings.promoPosterUrl || DEFAULT_WEBSITE_SETTINGS.promoPosterUrl,
        1000
      ),
      promoPdfUrl: sanitizeText(
        settings.promoPdfUrl || DEFAULT_WEBSITE_SETTINGS.promoPdfUrl,
        1000
      ),
      paymentGatewayConfigured: Boolean(settings.paymentGatewayConfigured),
      studentLoginEnabled: Boolean(settings.studentLoginEnabled),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'websiteSettings', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchClasses(): Promise<ScienceClass[]> {
  const path = 'classes';
  try {
    const snap = await getDocs(query(collection(db, path), limit(MAX_LIST)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ScienceClass, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchTimetables(): Promise<TimetableEntry[]> {
  const path = 'timetables';
  try {
    const snap = await getDocs(query(collection(db, path), limit(MAX_LIST)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TimetableEntry, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAnnouncements(): Promise<Announcement[]> {
  const path = 'announcements';
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('publishedAt', 'desc'), limit(MAX_LIST))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchYoutubeVideos(): Promise<YoutubeVideo[]> {
  const path = 'youtubeVideos';
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('publishedAt', 'desc'), limit(MAX_LIST))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<YoutubeVideo, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ------------------------------------------------------------------
// Protected Student Reads
// ------------------------------------------------------------------
export async function fetchStudentRegistrations(uid: string): Promise<Registration[]> {
  const path = 'registrations';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('userId', '==', uid), limit(30))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Registration, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchStudentPayments(uid: string): Promise<PaymentRecord[]> {
  const path = 'payments';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('userId', '==', uid), limit(30))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchProtectedTutes(): Promise<TuteResource[]> {
  const path = 'tutes';
  try {
    const snap = await getDocs(query(collection(db, path), limit(MAX_LIST)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TuteResource, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchProtectedRecordedVideos(): Promise<RecordedVideo[]> {
  const path = 'recordedVideos';
  try {
    const snap = await getDocs(query(collection(db, path), limit(MAX_LIST)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RecordedVideo, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchProtectedZoomLinks(): Promise<ZoomLink[]> {
  const path = 'zoomLinks';
  try {
    const snap = await getDocs(query(collection(db, path), limit(MAX_LIST)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ZoomLink, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ------------------------------------------------------------------
// Student Submissions
// ------------------------------------------------------------------
export async function submitRegistration(
  userId: string,
  data: {
    fullName: string;
    mobile: string;
    email: string;
    school: string;
    grade: ScienceClass['grade'];
    classType: ScienceClass['classType'];
    preferredClassId?: string;
    preferredClassName: string;
    additionalInfo?: string;
  }
): Promise<string> {
  const path = 'registrations';
  try {
    const payload: Record<string, unknown> = {
      userId,
      fullName: sanitizeText(data.fullName, 120),
      mobile: sanitizeText(data.mobile, 20),
      email: sanitizeText(data.email, 160),
      school: sanitizeText(data.school, 160),
      grade: data.grade,
      classType: data.classType,
      preferredClassName: sanitizeText(data.preferredClassName, 160),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (data.preferredClassId) {
      payload.preferredClassId = sanitizeText(data.preferredClassId, 128);
    }
    if (data.additionalInfo && data.additionalInfo.trim()) {
      payload.additionalInfo = sanitizeText(data.additionalInfo, 600);
    }
    const refDoc = await addDoc(collection(db, path), payload);
    return refDoc.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOwnUserProfile(
  uid: string,
  updates: { displayName: string; mobile?: string; school?: string; grade?: string }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: sanitizeText(updates.displayName, 120),
      mobile: sanitizeText(updates.mobile || '', 20),
      school: sanitizeText(updates.school || '', 160),
      grade: sanitizeText(updates.grade || '', 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitContactMessage(input: {
  name: string;
  mobile: string;
  email?: string;
  message: string;
}): Promise<string> {
  const path = 'contactMessages';
  try {
    const payload: Record<string, unknown> = {
      name: sanitizeText(input.name, 120),
      mobile: sanitizeText(input.mobile, 20),
      message: sanitizeText(input.message, 1500),
      createdAt: serverTimestamp(),
    };
    if (input.email && input.email.trim()) {
      payload.email = sanitizeText(input.email, 160);
    }
    const ref = await addDoc(collection(db, path), payload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ------------------------------------------------------------------
// Admin Reads & CRUD
// ------------------------------------------------------------------
export async function fetchAllRegistrations(): Promise<Registration[]> {
  const path = 'registrations';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Registration, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllStudents(): Promise<StudentRecord[]> {
  const path = 'students';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ ...(d.data() as StudentRecord), uid: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ ...(d.data() as UserProfile), uid: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const path = 'contactMessages';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessage, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllPayments(): Promise<PaymentRecord[]> {
  const path = 'payments';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function reviewRegistration(
  reg: Registration,
  decision: RegistrationStatus,
  adminNote: string
): Promise<void> {
  const path = `registrations/${reg.id}`;
  try {
    const batch = writeBatch(db);
    const regRef = doc(db, 'registrations', reg.id);
    const regUpdate: Record<string, unknown> = {
      userId: reg.userId,
      fullName: reg.fullName,
      mobile: reg.mobile,
      email: reg.email,
      school: reg.school,
      grade: reg.grade,
      classType: reg.classType,
      preferredClassName: reg.preferredClassName,
      status: decision,
      adminNote: sanitizeText(adminNote, 400),
      updatedAt: serverTimestamp(),
    };
    if (reg.preferredClassId) regUpdate.preferredClassId = reg.preferredClassId;
    if (reg.additionalInfo) regUpdate.additionalInfo = reg.additionalInfo;
    batch.update(regRef, regUpdate);

    if (decision === 'approved') {
      const studentRef = doc(db, 'students', reg.userId);
      const existingStudentSnap = await getDoc(studentRef);
      const prev = existingStudentSnap.exists()
        ? (existingStudentSnap.data() as Partial<StudentRecord>)
        : {};
      const enrolled = Array.from(
        new Set([...(prev.enrolledClassIds || []), ...(reg.preferredClassId ? [reg.preferredClassId] : [])])
      ).slice(0, 20);

      batch.set(studentRef, {
        uid: reg.userId,
        fullName: sanitizeText(reg.fullName, 120),
        email: sanitizeText(reg.email, 160),
        mobile: sanitizeText(reg.mobile, 20),
        school: sanitizeText(reg.school, 160),
        grade: reg.grade,
        enrolledClassIds: enrolled,
        hasPhysicalAccess: Boolean(prev.hasPhysicalAccess) || reg.classType === 'physical',
        hasOnlineAccess: Boolean(prev.hasOnlineAccess) || reg.classType === 'online',
        hasTutesAccess: true,
        updatedAt: serverTimestamp(),
      });

      const userRef = doc(db, 'users', reg.userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        batch.update(userRef, { accessApproved: true, updatedAt: serverTimestamp() });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateStudentPermissions(student: StudentRecord): Promise<void> {
  const path = `students/${student.uid}`;
  try {
    await setDoc(doc(db, 'students', student.uid), {
      uid: student.uid,
      fullName: sanitizeText(student.fullName, 120),
      email: sanitizeText(student.email, 160),
      mobile: sanitizeText(student.mobile || '', 20),
      school: sanitizeText(student.school || '', 160),
      grade: sanitizeText(student.grade, 30),
      enrolledClassIds: (student.enrolledClassIds || []).slice(0, 20),
      hasPhysicalAccess: Boolean(student.hasPhysicalAccess),
      hasOnlineAccess: Boolean(student.hasOnlineAccess),
      hasTutesAccess: Boolean(student.hasTutesAccess),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertClass(
  data: Omit<ScienceClass, 'id' | 'createdAt' | 'updatedAt'>,
  id?: string
): Promise<string> {
  const path = id ? `classes/${id}` : 'classes';
  try {
    const base: Record<string, unknown> = {
      title: sanitizeText(data.title, 140),
      grade: data.grade,
      classType: data.classType,
      medium: sanitizeText(data.medium, 40),
      location: sanitizeText(data.location, 160),
      day: sanitizeText(data.day, 40),
      startTime: sanitizeText(data.startTime, 20),
      endTime: sanitizeText(data.endTime, 20),
      isActive: Boolean(data.isActive),
      updatedAt: serverTimestamp(),
    };
    if (data.groupLabel) base.groupLabel = sanitizeText(data.groupLabel, 40);
    if (data.description) base.description = sanitizeText(data.description, 800);
    if (typeof data.feeLkr === 'number' && !Number.isNaN(data.feeLkr)) base.feeLkr = data.feeLkr;

    if (id) {
      await updateDoc(doc(db, 'classes', id), base);
      return id;
    }
    const created = await addDoc(collection(db, 'classes'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteClass(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'classes', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `classes/${id}`);
  }
}

export async function upsertZoomLink(data: Omit<ZoomLink, 'id' | 'updatedAt'>): Promise<void> {
  const safeClassId = sanitizeText(data.classId, 128).replace(/[^a-zA-Z0-9_-]/g, '_');
  const path = `zoomLinks/${safeClassId}`;
  try {
    await setDoc(doc(db, 'zoomLinks', safeClassId), {
      classId: safeClassId,
      className: sanitizeText(data.className, 140),
      grade: sanitizeText(data.grade, 30),
      meetingUrl: sanitizeText(data.meetingUrl, 500),
      meetingId: sanitizeText(data.meetingId || '', 40),
      passcode: sanitizeText(data.passcode || '', 40),
      scheduleNote: sanitizeText(data.scheduleNote || '', 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteZoomLink(classId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'zoomLinks', classId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `zoomLinks/${classId}`);
  }
}

export async function createTute(
  data: Omit<TuteResource, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'tutes';
  try {
    const payload: Record<string, unknown> = {
      title: sanitizeText(data.title, 160),
      lessonName: sanitizeText(data.lessonName, 160),
      grade: sanitizeText(data.grade, 30),
      category: sanitizeText(data.category, 60),
      description: sanitizeText(data.description || '', 600),
      downloadUrl: sanitizeText(data.downloadUrl, 1000),
      uploadDate: sanitizeText(data.uploadDate, 30),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (data.storagePath) payload.storagePath = sanitizeText(data.storagePath, 400);
    const created = await addDoc(collection(db, path), payload);
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteTute(tute: TuteResource): Promise<void> {
  try {
    await deleteDoc(doc(db, 'tutes', tute.id));
    if (tute.storagePath) {
      try {
        await deleteObject(ref(storage, tute.storagePath));
      } catch {
        // Ignore missing storage object during cleanup
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `tutes/${tute.id}`);
  }
}

export async function createRecordedVideo(
  data: Omit<RecordedVideo, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'recordedVideos';
  try {
    const created = await addDoc(collection(db, path), {
      title: sanitizeText(data.title, 160),
      grade: sanitizeText(data.grade, 30),
      category: sanitizeText(data.category, 60),
      description: sanitizeText(data.description || '', 600),
      videoUrl: sanitizeText(data.videoUrl, 1000),
      thumbnailUrl: sanitizeText(data.thumbnailUrl || '', 1000),
      duration: sanitizeText(data.duration || '', 30),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteRecordedVideo(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'recordedVideos', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `recordedVideos/${id}`);
  }
}

export async function createYoutubeVideo(
  data: Omit<YoutubeVideo, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'youtubeVideos';
  try {
    const created = await addDoc(collection(db, path), {
      title: sanitizeText(data.title, 160),
      description: sanitizeText(data.description || '', 600),
      youtubeUrl: sanitizeText(data.youtubeUrl, 500),
      youtubeId: sanitizeText(data.youtubeId, 20),
      grade: sanitizeText(data.grade, 30),
      category: sanitizeText(data.category, 60),
      publishedAt: sanitizeText(data.publishedAt, 30),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteYoutubeVideo(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'youtubeVideos', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `youtubeVideos/${id}`);
  }
}

export async function upsertTimetableEntry(
  data: Omit<TimetableEntry, 'id' | 'createdAt' | 'updatedAt'>,
  id?: string
): Promise<string> {
  const path = id ? `timetables/${id}` : 'timetables';
  try {
    const base = {
      className: sanitizeText(data.className, 140),
      grade: sanitizeText(data.grade, 30),
      day: sanitizeText(data.day, 30),
      startTime: sanitizeText(data.startTime, 20),
      endTime: sanitizeText(data.endTime, 20),
      classType: data.classType,
      locationOrPlatform: sanitizeText(data.locationOrPlatform, 160),
      sortOrder: Number.isFinite(data.sortOrder) ? data.sortOrder : 0,
      updatedAt: serverTimestamp(),
    };
    if (id) {
      await updateDoc(doc(db, 'timetables', id), base);
      return id;
    }
    const created = await addDoc(collection(db, 'timetables'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteTimetableEntry(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'timetables', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `timetables/${id}`);
  }
}

export async function upsertAnnouncement(
  data: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>,
  id?: string
): Promise<string> {
  const path = id ? `announcements/${id}` : 'announcements';
  try {
    const base = {
      title: sanitizeText(data.title, 160),
      body: sanitizeText(data.body, 2000),
      category: data.category,
      grade: sanitizeText(data.grade, 30),
      isImportant: Boolean(data.isImportant),
      publishedAt: sanitizeText(data.publishedAt, 30),
      updatedAt: serverTimestamp(),
    };
    if (id) {
      await updateDoc(doc(db, 'announcements', id), base);
      return id;
    }
    const created = await addDoc(collection(db, 'announcements'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteAnnouncement(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'announcements', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `announcements/${id}`);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `contactMessages/${id}`);
  }
}

// ------------------------------------------------------------------
// Firebase Storage Upload Helpers (Admin Only)
// ------------------------------------------------------------------
export async function uploadPdfTuteFile(file: File): Promise<{ storagePath: string; downloadUrl: string }> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `tutes/${Date.now()}_${safeName}`;
  const fileRef = ref(storage, storagePath);
  await uploadBytes(fileRef, file, { contentType: 'application/pdf' });
  const downloadUrl = await getDownloadURL(fileRef);
  return { storagePath, downloadUrl };
}

export async function uploadBrandingImageFile(file: File, slot: string): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `branding/${slot}_${Date.now()}_${safeName}`;
  const fileRef = ref(storage, storagePath);
  await uploadBytes(fileRef, file, { contentType: file.type || 'image/jpeg' });
  return getDownloadURL(fileRef);
}

/**
 * Optional one-click admin action to import the verified schedules printed on the
 * client-supplied official class posters into Firestore `classes` and `timetables`.
 * Never runs automatically on mount.
 */
export async function importOfficialPosterSchedules(instituteFilter: 'panhinda' | 'ism'): Promise<number> {
  const items = VERIFIED_POSTER_SCHEDULES.filter((item) =>
    instituteFilter === 'panhinda' ? item.sourceLabel === 'Official Poster' : item.sourceLabel === 'Official PDF Ad'
  ).slice(0, 10);

  const batch = writeBatch(db);
  items.forEach((item, idx) => {
    const classId = `poster_${instituteFilter}_${idx + 1}`;
    const title = `${item.grade} Science${item.groupLabel ? ` (${item.groupLabel})` : ''}`;
    batch.set(doc(db, 'classes', classId), {
      title,
      grade: item.grade,
      classType: item.classType,
      medium: 'Sinhala Medium',
      location: item.institute,
      day: item.day,
      startTime: item.startTime,
      endTime: item.endTime,
      groupLabel: item.groupLabel || '',
      description: `Verified schedule imported from ${item.sourceLabel}.`,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'timetables', classId), {
      className: title,
      grade: item.grade,
      day: item.day,
      startTime: item.startTime,
      endTime: item.endTime,
      classType: item.classType,
      locationOrPlatform: item.institute,
      sortOrder: idx + 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  try {
    await batch.commit();
    return items.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'classes');
  }
}

// ------------------------------------------------------------------
// Explore Science (Lessons, Diagrams, Resources, MCQ & Practice)
// ------------------------------------------------------------------
export async function fetchExploreLessons(): Promise<ExploreLesson[]> {
  const path = 'exploreLessons';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExploreLesson, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertExploreLesson(
  data: Omit<ExploreLesson, 'id' | 'createdAt' | 'updatedAt' | 'isOfficialBaseline'>,
  id?: string
): Promise<string> {
  const path = id ? `exploreLessons/${id}` : 'exploreLessons';
  try {
    const cleanDefinitions = (data.definitions || [])
      .filter((d) => d.termSi.trim() || d.termEn.trim())
      .slice(0, 30)
      .map((d) => ({
        termEn: sanitizeText(d.termEn || '', 120),
        termSi: sanitizeText(d.termSi || '', 140),
        definitionSi: sanitizeText(d.definitionSi || '', 600),
      }));

    const payload: Record<string, unknown> = {
      subject: data.subject,
      grade: data.grade,
      unitNumber: Number.isFinite(data.unitNumber) ? Math.max(1, Math.min(30, Math.round(data.unitNumber))) : 1,
      titleEn: sanitizeText(data.titleEn, 180),
      titleSi: sanitizeText(data.titleSi, 200),
      summarySi: sanitizeText(data.summarySi, 1500),
      explanationSi: sanitizeText(data.explanationSi || '', 6000),
      definitions: cleanDefinitions,
      isExamFocus: Boolean(data.isExamFocus),
      updatedAt: serverTimestamp(),
    };
    if (data.diagramSvgKey) payload.diagramSvgKey = sanitizeText(data.diagramSvgKey, 60);
    if (data.diagramUrl) payload.diagramUrl = sanitizeText(data.diagramUrl, 1000);
    if (data.diagramCaptionSi) payload.diagramCaptionSi = sanitizeText(data.diagramCaptionSi, 300);
    if (data.videoUrl) payload.videoUrl = sanitizeText(data.videoUrl, 1000);
    if (data.pdfUrl) payload.pdfUrl = sanitizeText(data.pdfUrl, 1000);

    if (id) {
      const safeId = sanitizeText(id, 128).replace(/[^a-zA-Z0-9_-]/g, '_');
      const docRef = doc(db, 'exploreLessons', safeId);
      const existing = await getDoc(docRef);
      if (existing.exists()) {
        await updateDoc(docRef, payload);
      } else {
        await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
      }
      return safeId;
    }

    const created = await addDoc(collection(db, 'exploreLessons'), {
      ...payload,
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteExploreLesson(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'exploreLessons', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `exploreLessons/${id}`);
  }
}

export async function fetchExploreQuestions(): Promise<ExploreQuestion[]> {
  const path = 'exploreQuestions';
  try {
    const snap = await getDocs(query(collection(db, path), limit(150)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExploreQuestion, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertExploreQuestion(
  data: Omit<ExploreQuestion, 'id' | 'createdAt' | 'updatedAt' | 'isOfficialBaseline'>,
  id?: string
): Promise<string> {
  const path = id ? `exploreQuestions/${id}` : 'exploreQuestions';
  try {
    const cleanOptions =
      data.questionType === 'mcq'
        ? (data.options || []).map((o) => sanitizeText(o, 400)).filter(Boolean).slice(0, 6)
        : [];
    const safeCorrectIdx =
      cleanOptions.length > 0 ? Math.max(0, Math.min(cleanOptions.length - 1, data.correctIndex || 0)) : 0;

    const payload: Record<string, unknown> = {
      subject: data.subject,
      grade: data.grade,
      unitNumber: Number.isFinite(data.unitNumber) ? Math.max(1, Math.min(30, Math.round(data.unitNumber))) : 1,
      questionType: data.questionType,
      questionSi: sanitizeText(data.questionSi, 1200),
      options: cleanOptions,
      correctIndex: safeCorrectIdx,
      explanationSi: sanitizeText(data.explanationSi || '', 2000),
      answerGuideSi: sanitizeText(data.answerGuideSi || '', 3000),
      updatedAt: serverTimestamp(),
    };

    if (id) {
      const safeId = sanitizeText(id, 128).replace(/[^a-zA-Z0-9_-]/g, '_');
      const docRef = doc(db, 'exploreQuestions', safeId);
      const existing = await getDoc(docRef);
      if (existing.exists()) {
        await updateDoc(docRef, payload);
      } else {
        await setDoc(docRef, { ...payload, createdAt: serverTimestamp() });
      }
      return safeId;
    }

    const created = await addDoc(collection(db, 'exploreQuestions'), {
      ...payload,
      createdAt: serverTimestamp(),
    });
    return created.id;
  } catch (error) {
    handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteExploreQuestion(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'exploreQuestions', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `exploreQuestions/${id}`);
  }
}

export async function uploadExploreAssetFile(file: File): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `explore/${Date.now()}_${safeName}`;
  const fileRef = ref(storage, storagePath);
  await uploadBytes(fileRef, file, {
    contentType: file.type || (file.name.endsWith('.pdf') ? 'application/pdf' : 'image/png'),
  });
  return getDownloadURL(fileRef);
}
