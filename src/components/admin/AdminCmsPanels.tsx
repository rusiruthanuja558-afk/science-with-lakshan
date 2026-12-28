import { useState } from 'react';
import { Trash2, Upload, Plus } from 'lucide-react';
import {
  createRecordedVideo,
  createTute,
  createYoutubeVideo,
  deleteAnnouncement,
  deleteClass,
  deleteContactMessage,
  deleteRecordedVideo,
  deleteTimetableEntry,
  deleteTute,
  deleteYoutubeVideo,
  deleteZoomLink,
  importOfficialPosterSchedules,
  uploadPdfTuteFile,
  upsertAnnouncement,
  upsertClass,
  upsertTimetableEntry,
  upsertZoomLink,
} from '../../lib/firestoreService';
import { parseFriendlyError } from '../../lib/firebase';
import {
  Announcement,
  ANNOUNCEMENT_CATEGORIES,
  AnnouncementCategory,
  ClassType,
  ContactMessage,
  GRADE_OPTIONS,
  GradeOption,
  PaymentRecord,
  RecordedVideo,
  ScienceClass,
  TimetableEntry,
  TuteResource,
  YoutubeVideo,
  ZoomLink,
} from '../../types/platform';
import { extractYoutubeId, formatCurrencyLkr, sanitizeSafeUrl } from '../../utils/validation';

interface NotifyProps {
  onNotify: (msg: string, isError?: boolean) => void;
  onRefresh: () => Promise<void>;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// ------------------------------------------------------------------
// 1. Classes Panel
// ------------------------------------------------------------------
export function ClassesPanel({
  classes,
  onNotify,
  onRefresh,
}: NotifyProps & { classes: ScienceClass[] }) {
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState<GradeOption>('Grade 10');
  const [classType, setClassType] = useState<ClassType>('physical');
  const [location, setLocation] = useState('');
  const [day, setDay] = useState('Saturday');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [groupLabel, setGroupLabel] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !startTime.trim() || !endTime.trim()) {
      onNotify('Please complete title, location/platform, start time, and end time.', true);
      return;
    }
    setBusy(true);
    try {
      await upsertClass({
        title,
        grade,
        classType,
        medium: 'Sinhala Medium',
        location,
        day,
        startTime,
        endTime,
        groupLabel,
        description,
        isActive: true,
      });
      setTitle('');
      setLocation('');
      setStartTime('');
      setEndTime('');
      setGroupLabel('');
      setDescription('');
      await onRefresh();
      onNotify('Class added successfully.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setBusy(false);
    }
  };

  const handleImport = async (institute: 'panhinda' | 'ism') => {
    setBusy(true);
    try {
      const count = await importOfficialPosterSchedules(institute);
      await onRefresh();
      onNotify(`Imported ${count} verified schedule entries from official poster.`);
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="edu-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#183153]">Add Physical or Online Class</h2>
            <p className="text-xs text-[#64748B]">
              Private Zoom links are managed separately under the Zoom Links tab.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleImport('panhinda')}
              className="px-3 py-1.5 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/50 text-xs font-semibold text-[#183153] hover:bg-[#F0F9FF] disabled:opacity-50"
            >
              Import Panhinda Poster
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleImport('ism')}
              className="px-3 py-1.5 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/50 text-xs font-semibold text-[#183153] hover:bg-[#F0F9FF] disabled:opacity-50"
            >
              Import ISM PDF Flyer
            </button>
          </div>
        </div>

        <form onSubmit={(e) => void handleAdd(e)} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Class Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value as GradeOption)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <select
            value={classType}
            onChange={(e) => setClassType(e.target.value as ClassType)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            <option value="physical">Physical</option>
            <option value="online">Online (Zoom)</option>
          </select>
          <input
            type="text"
            placeholder="Location or Zoom Online *"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Start (4:00 PM)"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
            />
            <input
              type="text"
              placeholder="End (6:30 PM)"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
            />
          </div>
          <input
            type="text"
            placeholder="Group label (optional)"
            value={groupLabel}
            onChange={(e) => setGroupLabel(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Short description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg btn-blue-gradient disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Save Class
          </button>
        </form>
      </div>

      <div className="edu-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px] text-sm">
            <thead>
              <tr className="bg-[#F0F9FF] border-b border-[#DDF2FF] text-xs text-[#64748B]">
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-3">Grade</th>
                <th className="py-3 px-3">Mode</th>
                <th className="py-3 px-3">Schedule</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDF2FF]">
              {classes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#64748B]">
                    No classes saved yet. Add a class above or import from the official posters.
                  </td>
                </tr>
              ) : (
                classes.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-4 font-semibold text-[#183153]">{c.title}</td>
                    <td className="py-3 px-3">{c.grade}</td>
                    <td className="py-3 px-3 capitalize">{c.classType}</td>
                    <td className="py-3 px-3 font-mono text-xs tabular-nums">
                      {c.day} {c.startTime}–{c.endTime}
                    </td>
                    <td className="py-3 px-3 font-sinhala text-xs">{c.location}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        aria-label={`Delete ${c.title}`}
                        onClick={() =>
                          void deleteClass(c.id)
                            .then(async () => {
                              await onRefresh();
                              onNotify('Class deleted.');
                            })
                            .catch((err) => onNotify(parseFriendlyError(err), true))
                        }
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 2. Protected Zoom Links Panel
// ------------------------------------------------------------------
export function ZoomPanel({
  zoomLinks,
  onNotify,
  onRefresh,
}: NotifyProps & { zoomLinks: ZoomLink[] }) {
  const [classId, setClassId] = useState('grade10_online');
  const [className, setClassName] = useState('');
  const [grade, setGrade] = useState<string>('Grade 10');
  const [meetingUrl, setMeetingUrl] = useState('');
  const [meetingId, setMeetingId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [scheduleNote, setScheduleNote] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim() || !sanitizeSafeUrl(meetingUrl)) {
      onNotify('Enter a valid class name and HTTPS Zoom meeting URL.', true);
      return;
    }
    try {
      await upsertZoomLink({ classId, className, grade, meetingUrl, meetingId, passcode, scheduleNote });
      setClassName('');
      setMeetingUrl('');
      setMeetingId('');
      setPasscode('');
      setScheduleNote('');
      await onRefresh();
      onNotify('Protected Zoom link saved.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <div>
          <h2 className="text-lg font-bold text-[#183153]">Save Protected Zoom Link</h2>
          <p className="text-xs text-[#64748B]">
            Strictly hidden from the public; readable only by approved Online Class students and admins.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Batch ID (e.g. grade10_online)"
            value={classId}
            onChange={(e) => setClassId(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-mono"
          />
          <input
            type="text"
            placeholder="Class Name *"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="url"
            placeholder="https://zoom.us/j/... *"
            value={meetingUrl}
            onChange={(e) => setMeetingUrl(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
          <input
            type="text"
            placeholder="Meeting ID"
            value={meetingId}
            onChange={(e) => setMeetingId(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-mono"
          />
          <input
            type="text"
            placeholder="Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-mono"
          />
          <input
            type="text"
            placeholder="Schedule note"
            value={scheduleNote}
            onChange={(e) => setScheduleNote(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg btn-blue-gradient"
        >
          Save Zoom Link
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {zoomLinks.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No Zoom links configured yet.</p>
        ) : (
          zoomLinks.map((z) => (
            <div key={z.id} className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#183153]">
                  {z.className} · {z.grade}
                </p>
                <p className="text-xs text-[#64748B] font-mono truncate">{z.meetingUrl}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete Zoom link ${z.className}`}
                onClick={() =>
                  void deleteZoomLink(z.id)
                    .then(async () => {
                      await onRefresh();
                      onNotify('Zoom link removed.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 3. Protected PDF Tutes Panel
// ------------------------------------------------------------------
export function TutesPanel({
  tutes,
  onNotify,
  onRefresh,
}: NotifyProps & { tutes: TuteResource[] }) {
  const [title, setTitle] = useState('');
  const [lessonName, setLessonName] = useState('');
  const [grade, setGrade] = useState<string>('Grade 10');
  const [category, setCategory] = useState('Theory Note');
  const [description, setDescription] = useState('');
  const [manualUrl, setManualUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !lessonName.trim()) {
      onNotify('Title and Lesson Name are required.', true);
      return;
    }
    setUploading(true);
    try {
      let downloadUrl = manualUrl.trim();
      let storagePath: string | undefined;
      if (file) {
        if (file.type !== 'application/pdf') {
          onNotify('Only PDF files are permitted for tutes.', true);
          return;
        }
        const uploaded = await uploadPdfTuteFile(file);
        downloadUrl = uploaded.downloadUrl;
        storagePath = uploaded.storagePath;
      }
      if (!sanitizeSafeUrl(downloadUrl)) {
        onNotify('Upload a PDF file or provide a valid HTTPS download URL.', true);
        return;
      }
      await createTute({
        title,
        lessonName,
        grade,
        category,
        description,
        storagePath,
        downloadUrl,
        uploadDate: new Date().toISOString().slice(0, 10),
      });
      setTitle('');
      setLessonName('');
      setDescription('');
      setManualUrl('');
      setFile(null);
      await onRefresh();
      onNotify('PDF tute uploaded successfully.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <div>
          <h2 className="text-lg font-bold text-[#183153]">Upload Protected PDF Tute / Note</h2>
          <p className="text-xs text-[#64748B]">
            Stored in Firebase Storage &amp; accessible only to students with Tutes permission.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Resource Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Lesson Name *"
            value={lessonName}
            onChange={(e) => setLessonName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Category (e.g. Theory Note, Revision, Paper)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Short description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
          <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#2196D2]/40 bg-[#F0F9FF]/40 text-sm text-[#183153] cursor-pointer hover:bg-[#F0F9FF]">
            <Upload className="w-4 h-4 text-[#2196D2]" />
            <span className="truncate">{file ? file.name : 'Choose PDF file to upload'}</span>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="sr-only"
            />
          </label>
          <input
            type="url"
            placeholder="Or paste HTTPS PDF URL"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="px-5 py-2 rounded-lg btn-blue-gradient disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : 'Save PDF Tute'}
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {tutes.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No PDF tutes uploaded yet.</p>
        ) : (
          tutes.map((t) => (
            <div key={t.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#183153]">{t.title}</p>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {t.grade} · {t.lessonName} · {t.category} · {t.uploadDate}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Delete tute ${t.title}`}
                onClick={() =>
                  void deleteTute(t)
                    .then(async () => {
                      await onRefresh();
                      onNotify('Tute deleted.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 4. Recorded Videos & YouTube Videos Panels
// ------------------------------------------------------------------
export function RecordedVideosPanel({
  videos,
  onNotify,
  onRefresh,
}: NotifyProps & { videos: RecordedVideo[] }) {
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('Grade 10');
  const [category, setCategory] = useState('Recorded Class');
  const [videoUrl, setVideoUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !sanitizeSafeUrl(videoUrl)) {
      onNotify('Enter a title and valid HTTPS video URL.', true);
      return;
    }
    try {
      await createRecordedVideo({ title, grade, category, videoUrl, duration, description });
      setTitle('');
      setVideoUrl('');
      setDuration('');
      setDescription('');
      await onRefresh();
      onNotify('Recorded lesson added.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#183153]">Add Protected Recorded Video Lesson</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Lesson Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Duration (e.g. 1h 45m)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="url"
            placeholder="Video URL (MP4 / unlisted YouTube) *"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-3"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg btn-blue-gradient"
        >
          Add Recorded Lesson
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {videos.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No recorded lessons added yet.</p>
        ) : (
          videos.map((v) => (
            <div key={v.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#183153]">{v.title}</p>
                <p className="text-xs text-[#64748B]">
                  {v.grade} · {v.category} {v.duration ? `· ${v.duration}` : ''}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Delete video ${v.title}`}
                onClick={() =>
                  void deleteRecordedVideo(v.id)
                    .then(async () => {
                      await onRefresh();
                      onNotify('Video removed.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function YoutubePanel({
  videos,
  onNotify,
  onRefresh,
}: NotifyProps & { videos: YoutubeVideo[] }) {
  const [title, setTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [grade, setGrade] = useState('Grade 10');
  const [category, setCategory] = useState('Lesson');
  const [description, setDescription] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ytId = extractYoutubeId(youtubeUrl);
    if (!title.trim() || !ytId) {
      onNotify('Enter a valid video title and YouTube URL.', true);
      return;
    }
    try {
      await createYoutubeVideo({
        title,
        youtubeUrl,
        youtubeId: ytId,
        grade,
        category,
        description,
        publishedAt: new Date().toISOString().slice(0, 10),
      });
      setTitle('');
      setYoutubeUrl('');
      setDescription('');
      await onRefresh();
      onNotify('YouTube video published.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#183153]">Add Public YouTube Video</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Video Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="url"
            placeholder="https://www.youtube.com/watch?v=... *"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg btn-blue-gradient"
        >
          Publish YouTube Video
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {videos.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No YouTube videos added yet.</p>
        ) : (
          videos.map((v) => (
            <div key={v.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#183153]">{v.title}</p>
                <p className="text-xs text-[#64748B] font-mono">
                  {v.grade} · ID: {v.youtubeId} · {v.publishedAt}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Delete YouTube video ${v.title}`}
                onClick={() =>
                  void deleteYoutubeVideo(v.id)
                    .then(async () => {
                      await onRefresh();
                      onNotify('YouTube video removed.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 5. Timetable & Announcements Panels
// ------------------------------------------------------------------
export function TimetablePanel({
  entries,
  onNotify,
  onRefresh,
}: NotifyProps & { entries: TimetableEntry[] }) {
  const [className, setClassName] = useState('');
  const [grade, setGrade] = useState('Grade 10');
  const [day, setDay] = useState('Saturday');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [classType, setClassType] = useState<ClassType>('physical');
  const [locationOrPlatform, setLocationOrPlatform] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim() || !startTime.trim() || !endTime.trim() || !locationOrPlatform.trim()) {
      onNotify('Complete all required timetable fields.', true);
      return;
    }
    try {
      await upsertTimetableEntry({
        className,
        grade,
        day,
        startTime,
        endTime,
        classType,
        locationOrPlatform,
        sortOrder: entries.length + 1,
      });
      setClassName('');
      setStartTime('');
      setEndTime('');
      setLocationOrPlatform('');
      await onRefresh();
      onNotify('Timetable entry saved.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#183153]">Add Timetable Entry</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Class Name *"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Start Time *"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <input
            type="text"
            placeholder="End Time *"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm"
          />
          <select
            value={classType}
            onChange={(e) => setClassType(e.target.value as ClassType)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            <option value="physical">Physical</option>
            <option value="online">Online (Zoom)</option>
          </select>
          <input
            type="text"
            placeholder="Location or Online Platform *"
            value={locationOrPlatform}
            onChange={(e) => setLocationOrPlatform(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-3"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg btn-blue-gradient"
        >
          Save Timetable Row
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {entries.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No timetable rows saved yet.</p>
        ) : (
          entries.map((row) => (
            <div key={row.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#183153]">
                  {row.className} · {row.grade}
                </p>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {row.day} {row.startTime}–{row.endTime} · {row.classType} · {row.locationOrPlatform}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Delete timetable entry ${row.className}`}
                onClick={() =>
                  void deleteTimetableEntry(row.id)
                    .then(async () => {
                      await onRefresh();
                      onNotify('Timetable row deleted.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function AnnouncementsPanel({
  items,
  onNotify,
  onRefresh,
}: NotifyProps & { items: Announcement[] }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<AnnouncementCategory>('New Class');
  const [grade, setGrade] = useState('All Grades');
  const [isImportant, setIsImportant] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      onNotify('Enter both title and announcement body.', true);
      return;
    }
    try {
      await upsertAnnouncement({
        title,
        body,
        category,
        grade,
        isImportant,
        publishedAt: new Date().toISOString().slice(0, 10),
      });
      setTitle('');
      setBody('');
      setIsImportant(false);
      await onRefresh();
      onNotify('Announcement published.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => void handleSave(e)}
        className="edu-card rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#183153]">Publish Announcement</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Announcement Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm md:col-span-2"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as AnnouncementCategory)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            {ANNOUNCEMENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
          >
            <option value="All Grades">All Grades</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-[#183153] md:col-span-2">
            <input
              type="checkbox"
              checked={isImportant}
              onChange={(e) => setIsImportant(e.target.checked)}
              className="rounded border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
            />
            Mark as Important notice
          </label>
          <textarea
            rows={4}
            placeholder="Write announcement in Sinhala or English..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none text-sm font-sinhala md:col-span-3"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg btn-blue-gradient"
        >
          Publish Notice
        </button>
      </form>

      <div className="edu-card rounded-2xl divide-y divide-[#DDF2FF]">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-[#64748B]">No announcements published yet.</p>
        ) : (
          items.map((a) => (
            <div key={a.id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {a.category} · {a.grade} · {a.publishedAt}
                </p>
                <p className="text-sm font-bold text-[#183153]">{a.title}</p>
                <p className="text-xs text-[#64748B] mt-0.5 line-clamp-2 font-sinhala">{a.body}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete announcement ${a.title}`}
                onClick={() =>
                  void deleteAnnouncement(a.id)
                    .then(async () => {
                      await onRefresh();
                      onNotify('Announcement deleted.');
                    })
                    .catch((err) => onNotify(parseFriendlyError(err), true))
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 6. Inquiries & Payments Panel
// ------------------------------------------------------------------
export function MessagesAndPaymentsPanel({
  messages,
  payments,
  onNotify,
  onRefresh,
}: NotifyProps & { messages: ContactMessage[]; payments: PaymentRecord[] }) {
  return (
    <div className="space-y-8">
      <section className="edu-card rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#183153]">Contact Inquiries</h2>
        {messages.length === 0 ? (
          <p className="text-sm text-[#64748B]">No messages received yet.</p>
        ) : (
          <div className="divide-y divide-[#DDF2FF]">
            {messages.map((m) => (
              <div key={m.id} className="py-3 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#183153]">
                    {m.name} · <span className="font-mono font-normal text-xs">{m.mobile}</span>
                  </p>
                  {m.email && <p className="text-xs text-[#64748B]">{m.email}</p>}
                  <p className="text-sm text-[#183153]">{m.message}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete message from ${m.name}`}
                  onClick={() =>
                    void deleteContactMessage(m.id)
                      .then(async () => {
                        await onRefresh();
                        onNotify('Message removed.');
                      })
                      .catch((err) => onNotify(parseFriendlyError(err), true))
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="edu-card rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#183153]">Payment Records (PayHere Architecture)</h2>
          <p className="text-xs text-[#64748B] mt-1">
            Status: <strong>Pending Integration</strong>. Configure <code>PAYHERE_MERCHANT_ID</code> and{' '}
            <code>PAYHERE_MERCHANT_SECRET</code> in your server environment before accepting live payments. Server-side hash verification is required before marking any transaction verified.
          </p>
        </div>
        {payments.length === 0 ? (
          <p className="text-sm text-[#64748B]">No payment records logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm min-w-[540px]">
              <thead>
                <tr className="border-b border-[#DDF2FF] text-xs text-[#64748B]">
                  <th className="py-2 pr-3">Order ID</th>
                  <th className="py-2 px-3">Class</th>
                  <th className="py-2 px-3">Amount</th>
                  <th className="py-2 pl-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDF2FF] tabular-nums">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 pr-3 font-mono text-xs">{p.orderId}</td>
                    <td className="py-2.5 px-3">{p.className}</td>
                    <td className="py-2.5 px-3">{formatCurrencyLkr(p.amountLkr)}</td>
                    <td className="py-2.5 pl-3 capitalize">{p.status.replace('_', ' ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
