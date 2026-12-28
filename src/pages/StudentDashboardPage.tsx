import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Calendar,
  CreditCard,
  Download,
  FileText,
  Lock,
  LogOut,
  PlayCircle,
  ShieldCheck,
  User as UserIcon,
  Video,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchAnnouncements,
  fetchProtectedRecordedVideos,
  fetchProtectedTutes,
  fetchProtectedZoomLinks,
  fetchStudentPayments,
  fetchStudentRegistrations,
  fetchTimetables,
  fetchYoutubeVideos,
  updateOwnUserProfile,
} from '../lib/firestoreService';
import { parseFriendlyError } from '../lib/firebase';
import {
  Announcement,
  GRADE_OPTIONS,
  PaymentRecord,
  RecordedVideo,
  Registration,
  TimetableEntry,
  TuteResource,
  YoutubeVideo,
  ZoomLink,
} from '../types/platform';
import { formatCurrencyLkr, sanitizeSafeUrl, sortTimetableByDay } from '../utils/validation';
import { PdfAdModal } from '../components/PdfAdModal';

export function StudentDashboardPage() {
  const {
    user,
    authReady,
    userProfile,
    studentRecord,
    isAdmin,
    settings,
    resendVerificationEmail,
    refreshStudentData,
    logout,
  } = useAuth();

  const [tab, setTab] = useState<'overview' | 'resources' | 'online' | 'profile' | 'payments'>(
    'overview'
  );
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [timetables, setTimetables] = useState<TimetableEntry[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [tutes, setTutes] = useState<TuteResource[]>([]);
  const [videos, setVideos] = useState<RecordedVideo[]>([]);
  const [youtubeVideos, setYoutubeVideos] = useState<YoutubeVideo[]>([]);
  const [zoomLinks, setZoomLinks] = useState<ZoomLink[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [profileName, setProfileName] = useState('');
  const [profileMobile, setProfileMobile] = useState('');
  const [profileSchool, setProfileSchool] = useState('');
  const [profileGrade, setProfileGrade] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [verifyMsg, setVerifyMsg] = useState('');
  const [pdfPreview, setPdfPreview] = useState<{ title: string; url: string; subtitle: string } | null>(null);

  const hasTutes = Boolean(isAdmin || studentRecord?.hasTutesAccess);
  const hasOnline = Boolean(isAdmin || studentRecord?.hasOnlineAccess);

  useEffect(() => {
    if (!authReady || !user) return;
    setProfileName(userProfile?.displayName || user.displayName || '');
    setProfileMobile(userProfile?.mobile || '');
    setProfileSchool(userProfile?.school || '');
    setProfileGrade(userProfile?.grade || '');
  }, [authReady, user, userProfile]);

  useEffect(() => {
    if (!authReady || !user) return;
    setLoading(true);
    const uid = user.uid;

    Promise.all([
      fetchStudentRegistrations(uid).catch(() => []),
      fetchTimetables().catch(() => []),
      fetchAnnouncements().catch(() => []),
      fetchYoutubeVideos().catch(() => []),
      fetchStudentPayments(uid).catch(() => []),
      hasTutes ? fetchProtectedTutes().catch(() => []) : Promise.resolve([]),
      hasOnline || hasTutes ? fetchProtectedRecordedVideos().catch(() => []) : Promise.resolve([]),
      hasOnline ? fetchProtectedZoomLinks().catch(() => []) : Promise.resolve([]),
    ])
      .then(([regs, tt, ann, yt, pay, tu, rec, zm]) => {
        setRegistrations(regs);
        setTimetables(sortTimetableByDay(tt));
        setAnnouncements(ann.slice(0, 6));
        setYoutubeVideos(yt.slice(0, 6));
        setPayments(pay);
        setTutes(tu);
        setVideos(rec);
        setZoomLinks(zm);
      })
      .finally(() => setLoading(false));
  }, [authReady, user, hasTutes, hasOnline]);

  if (!authReady) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-slate-600">
        Loading your portal...
      </div>
    );
  }

  if (!settings.studentLoginEnabled && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErr('');
    setProfileMsg('');
    if (profileName.trim().length < 2) {
      setProfileErr('Display name must be at least 2 characters.');
      return;
    }
    try {
      await updateOwnUserProfile(user.uid, {
        displayName: profileName,
        mobile: profileMobile,
        school: profileSchool,
        grade: profileGrade,
      });
      await refreshStudentData();
      setProfileMsg('Profile updated successfully.');
    } catch (err) {
      setProfileErr(parseFriendlyError(err));
    }
  };

  const displayName = userProfile?.displayName || user.displayName || user.email || 'Student';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/70 border border-[#DDF2FF] text-[#183153] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_12px_36px_-20px_rgba(33,150,210,0.28)]">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#2196D2]">Student Dashboard</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#183153]">
            Welcome, {displayName}
          </h1>
          <p className="text-sm text-[#64748B]">
            {studentRecord
              ? `Enrolled Grade: ${studentRecord.grade} · Access: ${
                  [
                    studentRecord.hasPhysicalAccess ? 'Physical' : '',
                    studentRecord.hasOnlineAccess ? 'Online Zoom' : '',
                    studentRecord.hasTutesAccess ? 'PDF Tutes' : '',
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Pending'
                }`
              : 'Account status: Waiting for teacher approval on class registration.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isAdmin && (
            <Link
              to="/admin"
              className="btn-blue-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              Open Admin Dashboard
            </Link>
          )}
          <Link
            to="/register"
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F0F9FF] border border-[#DDF2FF] text-[#183153] text-sm font-semibold whitespace-nowrap transition-colors"
          >
            New Registration
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F0F9FF] border border-[#DDF2FF] text-[#64748B] hover:text-[#183153] text-sm font-medium whitespace-nowrap transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {!user.emailVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-amber-900">
          <span>Please verify your email address ({user.email}) to ensure uninterrupted access.</span>
          <button
            type="button"
            onClick={() =>
              void resendVerificationEmail()
                .then(() => setVerifyMsg('Verification email sent.'))
                .catch((err) => setVerifyMsg(parseFriendlyError(err)))
            }
            className="px-3.5 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-semibold whitespace-nowrap self-start sm:self-auto"
          >
            Resend Email
          </button>
          {verifyMsg && <span className="text-xs font-medium">{verifyMsg}</span>}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-[#F0F9FF] border border-[#DDF2FF] p-1 rounded-xl w-fit">
        {(
          [
            { id: 'overview', label: 'Overview', icon: Calendar },
            { id: 'resources', label: 'PDF Tutes & Videos', icon: BookOpen },
            { id: 'online', label: 'Zoom Classes', icon: Video },
            { id: 'payments', label: 'Payments', icon: CreditCard },
            { id: 'profile', label: 'My Profile', icon: UserIcon },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              tab === id
                ? 'btn-blue-gradient'
                : 'text-[#64748B] hover:text-[#183153] hover:bg-white/70'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-36 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          {tab === 'overview' && (
            <div className="space-y-8">
              {/* Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="edu-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-[#64748B]">Registrations</p>
                  <p className="text-2xl font-bold text-[#183153] mt-1 tabular-nums">
                    {registrations.length}
                  </p>
                </div>
                <div className="edu-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-[#64748B]">PDF Tutes Access</p>
                  <p className="text-base font-bold text-[#2196D2] mt-2">
                    {hasTutes ? 'Approved' : 'Pending Approval'}
                  </p>
                </div>
                <div className="edu-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-[#64748B]">Online Zoom Access</p>
                  <p className="text-base font-bold text-[#2196D2] mt-2">
                    {hasOnline ? 'Approved' : 'Pending Approval'}
                  </p>
                </div>
                <div className="edu-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-[#64748B]">Latest Notices</p>
                  <p className="text-2xl font-bold text-[#183153] mt-1 tabular-nums">
                    {announcements.length}
                  </p>
                </div>
              </div>

              {/* Registration Status List */}
              <section className="edu-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-lg font-bold text-[#183153]">My Class Registrations</h2>
                  <Link
                    to="/register"
                    className="text-xs font-semibold text-[#2196D2] hover:underline"
                  >
                    Apply for another class
                  </Link>
                </div>

                {registrations.length === 0 ? (
                  <p className="text-sm text-[#64748B]">
                    You have not submitted any class registration yet. Submit the registration form to request access to physical or online classes.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px] text-sm">
                      <thead>
                        <tr className="border-b border-[#DDF2FF] text-xs text-[#64748B]">
                          <th className="py-2.5 pr-4">Class</th>
                          <th className="py-2.5 px-3">Grade</th>
                          <th className="py-2.5 px-3">Mode</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 pl-3">Teacher Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDF2FF]">
                        {registrations.map((reg) => (
                          <tr key={reg.id}>
                            <td className="py-3 pr-4 font-medium text-[#183153]">
                              {reg.preferredClassName}
                            </td>
                            <td className="py-3 px-3 text-[#64748B]">{reg.grade}</td>
                            <td className="py-3 px-3 capitalize text-[#64748B]">{reg.classType}</td>
                            <td className="py-3 px-3 font-semibold capitalize">
                              <span
                                className={
                                  reg.status === 'approved'
                                    ? 'text-emerald-700'
                                    : reg.status === 'rejected'
                                    ? 'text-red-700'
                                    : 'text-amber-700'
                                }
                              >
                                {reg.status}
                              </span>
                            </td>
                            <td className="py-3 pl-3 text-[#64748B] text-xs">
                              {reg.adminNote || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Timetable & Announcements */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <section className="edu-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#183153]">Class Timetable</h2>
                    <Link to="/timetable" className="text-xs font-semibold text-[#2196D2] hover:underline">
                      Full timetable
                    </Link>
                  </div>
                  {timetables.length === 0 ? (
                    <p className="text-sm text-[#64748B]">
                      No live timetable published yet. Check the public timetable page for official flyer schedules.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#DDF2FF] text-sm">
                      {timetables.slice(0, 6).map((t) => (
                        <div key={t.id} className="py-2.5 flex justify-between gap-4">
                          <div>
                            <p className="font-semibold text-[#183153]">{t.className}</p>
                            <p className="text-xs text-[#64748B]">{t.locationOrPlatform}</p>
                          </div>
                          <p className="text-xs font-mono text-[#2196D2] tabular-nums whitespace-nowrap">
                            {t.day} · {t.startTime}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="edu-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#2196D2]" />
                    <h2 className="text-lg font-bold text-[#183153]">Latest Announcements</h2>
                  </div>
                  {announcements.length === 0 ? (
                    <p className="text-sm text-[#64748B]">No announcements published yet.</p>
                  ) : (
                    <div className="divide-y divide-[#DDF2FF]">
                      {announcements.map((a) => (
                        <article key={a.id} className="py-3 space-y-1">
                          <p className="text-xs text-[#64748B] tabular-nums">
                            {a.category} · {a.publishedAt}
                          </p>
                          <p className="text-sm font-bold text-[#183153]">{a.title}</p>
                          <p className="text-xs text-[#64748B] line-clamp-2 font-sinhala">{a.body}</p>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}

          {tab === 'resources' && (
            <div className="space-y-8">
              <section className="edu-card rounded-2xl p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#183153]">Authorized PDF Tutes &amp; Notes</h2>
                {!hasTutes ? (
                  <div className="p-5 bg-[#F0F9FF] border border-[#DDF2FF] rounded-xl flex items-start gap-3">
                    <Lock className="w-5 h-5 text-[#2196D2] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#64748B]">
                      Protected PDF tutes unlock after the teacher approves your class registration.
                    </p>
                  </div>
                ) : tutes.length === 0 ? (
                  <p className="text-sm text-[#64748B]">No PDF tutes uploaded yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tutes.map((t) => {
                      const safeUrl = sanitizeSafeUrl(t.downloadUrl);
                      return (
                        <div key={t.id} className="border border-[#DDF2FF] bg-[#F0F9FF]/40 rounded-xl p-4 space-y-3">
                          <div>
                            <p className="text-xs text-[#64748B] tabular-nums">
                              {t.grade} · {t.uploadDate}
                            </p>
                            <h3 className="text-sm font-bold text-[#183153] mt-0.5">{t.title}</h3>
                            <p className="text-xs text-[#2196D2]">{t.lessonName}</p>
                          </div>
                          {safeUrl && (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setPdfPreview({
                                    title: t.title,
                                    url: safeUrl,
                                    subtitle: `${t.grade} · ${t.lessonName}`,
                                  })
                                }
                                className="btn-blue-gradient flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                Preview
                              </button>
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DDF2FF] bg-white text-xs font-semibold text-[#183153] hover:bg-[#F0F9FF]"
                              >
                                <Download className="w-3.5 h-3.5 text-[#2196D2]" />
                                PDF
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="edu-card rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#183153]">Recorded Video Lessons</h2>
                {!(hasOnline || hasTutes) ? (
                  <p className="text-sm text-[#64748B]">
                    Video lesson replays unlock after your registration is approved.
                  </p>
                ) : videos.length === 0 ? (
                  <p className="text-sm text-[#64748B]">No recorded video lessons published yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {videos.map((v) => {
                      const safeUrl = sanitizeSafeUrl(v.videoUrl);
                      return (
                        <div key={v.id} className="border border-[#DDF2FF] bg-[#F0F9FF]/40 rounded-xl p-4 space-y-2">
                          <p className="text-xs text-[#64748B]">
                            {v.grade} · {v.category}
                          </p>
                          <h3 className="text-sm font-bold text-[#183153]">{v.title}</h3>
                          {safeUrl && (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2196D2] hover:underline"
                            >
                              <PlayCircle className="w-4 h-4" />
                              Watch Lesson
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {youtubeVideos.length > 0 && (
                <section className="edu-card rounded-2xl p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#183153]">Public YouTube Lessons</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {youtubeVideos.map((yt) => (
                      <div key={yt.id} className="border border-[#DDF2FF] rounded-xl overflow-hidden bg-white">
                        <div className="aspect-video bg-[#F0F9FF]">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt.youtubeId)}`}
                            title={yt.title}
                            loading="lazy"
                            className="w-full h-full"
                            allowFullScreen
                          />
                        </div>
                        <p className="p-3 text-sm font-semibold text-[#183153]">{yt.title}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {tab === 'online' && (
            <section className="edu-card rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-[#183153]">Online Zoom Sessions</h2>
              {!hasOnline ? (
                <div className="p-5 bg-[#F0F9FF] border border-[#DDF2FF] rounded-xl space-y-2">
                  <p className="text-sm font-semibold text-[#183153] flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#2196D2]" />
                    Online Zoom Access Locked
                  </p>
                  <p className="text-sm text-[#64748B]">
                    Register for Online Classes and wait for teacher approval to unlock private Zoom meeting URLs and passcodes.
                  </p>
                </div>
              ) : zoomLinks.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  No active Zoom links have been published yet. Please check back before class time.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {zoomLinks.map((z) => {
                    const safeUrl = sanitizeSafeUrl(z.meetingUrl);
                    return (
                      <div key={z.id} className="border border-[#DDF2FF] rounded-xl p-5 space-y-2 bg-[#F0F9FF]">
                        <p className="text-xs text-[#2196D2] font-medium">{z.grade}</p>
                        <h3 className="text-base font-bold text-[#183153]">{z.className}</h3>
                        {z.scheduleNote && <p className="text-xs text-[#64748B]">{z.scheduleNote}</p>}
                        <div className="text-xs font-mono text-[#183153] tabular-nums space-y-0.5">
                          {z.meetingId && <p>Meeting ID: {z.meetingId}</p>}
                          {z.passcode && <p>Passcode: {z.passcode}</p>}
                        </div>
                        {safeUrl && (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-blue-gradient inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-xl text-xs font-semibold"
                          >
                            <Video className="w-3.5 h-3.5" />
                            Join Zoom Class
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {tab === 'payments' && (
            <section className="edu-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#183153]">Payment History (PayHere Ready)</h2>
                <p className="text-sm text-[#64748B]">
                  Online card payments are architected for PayHere Sri Lanka with server-side hash verification. Status: <strong className="text-[#183153]">Pending Integration</strong> until live merchant credentials are configured by the administrator. No card data is ever collected or stored here.
                </p>
              </div>
              {payments.length === 0 ? (
                <p className="text-sm text-[#64748B] border-t border-[#DDF2FF] pt-4">
                  No payment records associated with your account.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm min-w-[520px]">
                    <thead>
                      <tr className="border-b border-[#DDF2FF] text-xs text-[#64748B]">
                        <th className="py-2 pr-4">Order ID</th>
                        <th className="py-2 px-3">Class</th>
                        <th className="py-2 px-3">Amount</th>
                        <th className="py-2 pl-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDF2FF] tabular-nums">
                      {payments.map((p) => (
                        <tr key={p.id}>
                          <td className="py-3 pr-4 font-mono text-xs text-[#183153]">{p.orderId}</td>
                          <td className="py-3 px-3 text-[#183153]">{p.className}</td>
                          <td className="py-3 px-3 text-[#183153]">{formatCurrencyLkr(p.amountLkr)}</td>
                          <td className="py-3 pl-3 capitalize text-[#64748B]">{p.status.replace('_', ' ')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {tab === 'profile' && (
            <form
              onSubmit={(e) => void handleSaveProfile(e)}
              className="edu-card rounded-2xl p-6 sm:p-8 max-w-2xl space-y-5"
            >
              <h2 className="text-xl font-bold text-[#183153]">Student Profile</h2>
              <p className="text-xs text-[#64748B]">
                Email: {user.email} · Role: Student (approval permissions are managed strictly by the teacher)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-name" className="block text-sm font-medium text-[#183153] mb-1">
                    Full Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="prof-mobile" className="block text-sm font-medium text-[#183153] mb-1">
                    Mobile Number
                  </label>
                  <input
                    id="prof-mobile"
                    type="tel"
                    value={profileMobile}
                    onChange={(e) => setProfileMobile(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] tabular-nums focus:border-[#2196D2] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-school" className="block text-sm font-medium text-[#183153] mb-1">
                    School
                  </label>
                  <input
                    id="prof-school"
                    type="text"
                    value={profileSchool}
                    onChange={(e) => setProfileSchool(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="prof-grade" className="block text-sm font-medium text-[#183153] mb-1">
                    Grade
                  </label>
                  <select
                    id="prof-grade"
                    value={profileGrade}
                    onChange={(e) => setProfileGrade(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] text-sm bg-white text-[#183153] focus:border-[#2196D2] focus:outline-none"
                  >
                    <option value="">Select grade</option>
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {profileErr && <p className="text-xs text-red-600">{profileErr}</p>}
              {profileMsg && <p className="text-xs text-emerald-700 font-medium">{profileMsg}</p>}

              <button
                type="submit"
                className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Save Profile
              </button>
            </form>
          )}
        </>
      )}

      <PdfAdModal
        open={Boolean(pdfPreview)}
        onClose={() => setPdfPreview(null)}
        title={pdfPreview?.title || ''}
        subtitle={pdfPreview?.subtitle}
        pdfUrl={pdfPreview?.url || ''}
      />
    </div>
  );
}
