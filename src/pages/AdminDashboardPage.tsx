import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  PlayCircle,
  Search,
  Settings,
  Users,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchAllPayments,
  fetchAllRegistrations,
  fetchAllStudents,
  fetchAnnouncements,
  fetchClasses,
  fetchContactMessages,
  fetchProtectedRecordedVideos,
  fetchProtectedTutes,
  fetchProtectedZoomLinks,
  fetchTimetables,
  fetchYoutubeVideos,
  reviewRegistration,
  updateStudentPermissions,
} from '../lib/firestoreService';
import { parseFriendlyError } from '../lib/firebase';
import {
  Announcement,
  ContactMessage,
  PaymentRecord,
  RecordedVideo,
  Registration,
  ScienceClass,
  StudentRecord,
  TimetableEntry,
  TuteResource,
  YoutubeVideo,
  ZoomLink,
} from '../types/platform';
import { sortTimetableByDay } from '../utils/validation';
import {
  AnnouncementsPanel,
  ClassesPanel,
  MessagesAndPaymentsPanel,
  RecordedVideosPanel,
  TimetablePanel,
  TutesPanel,
  YoutubePanel,
  ZoomPanel,
} from '../components/admin/AdminCmsPanels';
import { AdminSettingsPanel } from '../components/admin/AdminSettingsPanel';
import { BrandLogo } from '../components/BrandLogo';

type AdminSection =
  | 'overview'
  | 'registrations'
  | 'students'
  | 'classes'
  | 'zoom'
  | 'tutes'
  | 'videos'
  | 'youtube'
  | 'timetable'
  | 'announcements'
  | 'messages'
  | 'settings';

const NAV_ITEMS: { id: AdminSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'registrations', label: 'Registrations', icon: Users },
  { id: 'students', label: 'Students & Access', icon: Lock },
  { id: 'classes', label: 'Classes', icon: BookOpen },
  { id: 'zoom', label: 'Zoom Links', icon: Video },
  { id: 'tutes', label: 'PDF Tutes', icon: BookOpen },
  { id: 'videos', label: 'Recorded Videos', icon: PlayCircle },
  { id: 'youtube', label: 'YouTube Videos', icon: Youtube },
  { id: 'timetable', label: 'Timetable', icon: Calendar },
  { id: 'announcements', label: 'Announcements', icon: Bell },
  { id: 'messages', label: 'Inquiries & Payments', icon: MessageSquare },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

export function AdminDashboardPage() {
  const { user, authReady, isAdmin, logout } = useAuth();
  const [section, setSection] = useState<AdminSection>('overview');
  const [toast, setToast] = useState<{ text: string; isError: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [classes, setClasses] = useState<ScienceClass[]>([]);
  const [zoomLinks, setZoomLinks] = useState<ZoomLink[]>([]);
  const [tutes, setTutes] = useState<TuteResource[]>([]);
  const [videos, setVideos] = useState<RecordedVideo[]>([]);
  const [ytVideos, setYtVideos] = useState<YoutubeVideo[]>([]);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  const [regSearch, setRegSearch] = useState('');
  const [regStatusFilter, setRegStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const notify = useCallback((text: string, isError = false) => {
    setToast({ text, isError });
    window.setTimeout(() => setToast(null), 4500);
  }, []);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [regs, std, cls, zm, tu, vid, yt, tt, ann, msg, pay] = await Promise.all([
        fetchAllRegistrations().catch(() => []),
        fetchAllStudents().catch(() => []),
        fetchClasses().catch(() => []),
        fetchProtectedZoomLinks().catch(() => []),
        fetchProtectedTutes().catch(() => []),
        fetchProtectedRecordedVideos().catch(() => []),
        fetchYoutubeVideos().catch(() => []),
        fetchTimetables().catch(() => []),
        fetchAnnouncements().catch(() => []),
        fetchContactMessages().catch(() => []),
        fetchAllPayments().catch(() => []),
      ]);
      setRegistrations(regs);
      setStudents(std);
      setClasses(cls);
      setZoomLinks(zm);
      setTutes(tu);
      setVideos(vid);
      setYtVideos(yt);
      setTimetable(sortTimetableByDay(tt));
      setAnnouncements(ann);
      setMessages(msg);
      setPayments(pay);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAll();
    }
  }, [authReady, isAdmin, loadAll]);

  const filteredRegs = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    return registrations.filter((r) => {
      const matchStatus = regStatusFilter === 'all' || r.status === regStatusFilter;
      const matchQ =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.mobile.includes(q) ||
        r.school.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [registrations, regSearch, regStatusFilter]);

  if (!authReady) {
    return <div className="p-20 text-center text-sm text-slate-600">Checking administrator access...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <Lock className="w-10 h-10 text-red-600 mx-auto" />
          <h1 className="text-2xl font-bold text-[#071429]">Administrator Access Required</h1>
          <p className="text-sm text-slate-600">
            This dashboard is restricted to verified Science with Lakshan administrator accounts. Student accounts cannot access administrative tools.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to="/student"
              className="px-5 py-2.5 rounded-lg bg-[#071429] text-white text-sm font-semibold"
            >
              Go to Student Portal
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold"
            >
              Switch Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleReview = async (reg: Registration, decision: 'approved' | 'rejected') => {
    const note = decision === 'approved' ? 'Approved by teacher' : 'Please contact teacher via WhatsApp';
    try {
      await reviewRegistration(reg, decision, note);
      await loadAll();
      notify(`Registration ${decision} for ${reg.fullName}.`);
    } catch (err) {
      notify(parseFriendlyError(err), true);
    }
  };

  const handleTogglePerm = async (
    student: StudentRecord,
    field: 'hasPhysicalAccess' | 'hasOnlineAccess' | 'hasTutesAccess'
  ) => {
    try {
      await updateStudentPermissions({ ...student, [field]: !student[field] });
      await loadAll();
      notify(`Updated permissions for ${student.fullName}.`);
    } catch (err) {
      notify(parseFriendlyError(err), true);
    }
  };

  const pendingCount = registrations.filter((r) => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#071429] text-slate-200 flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <BrandLogo size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">Admin Console</p>
            <p className="text-xs text-cyan-300 truncate">Science with Lakshan</p>
          </div>
        </div>

        <nav className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                section === id
                  ? 'bg-cyan-400 text-[#071429] font-semibold'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 flex items-center justify-between gap-2">
          <Link to="/" className="text-xs text-slate-300 hover:text-white underline underline-offset-4">
            Public Site
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 space-y-6 min-w-0">
        {toast && (
          <div
            role="status"
            className={`px-4 py-3 rounded-lg text-sm font-medium border ${
              toast.isError
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {toast.text}
          </div>
        )}

        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs text-slate-500">Signed in as {user.email}</p>
            <h1 className="text-2xl font-extrabold text-[#071429] tracking-tight">
              {NAV_ITEMS.find((i) => i.id === section)?.label}
            </h1>
          </div>
          <Link
            to="/student"
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#071429] hover:bg-slate-50"
          >
            Preview Student View
          </Link>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-white border border-slate-200 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {section === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Pending Approvals</p>
                    <p className="text-3xl font-bold text-[#071429] mt-1">{pendingCount}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Approved Students</p>
                    <p className="text-3xl font-bold text-[#071429] mt-1">{students.length}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Active Classes</p>
                    <p className="text-3xl font-bold text-[#071429] mt-1">{classes.length}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Protected Tutes</p>
                    <p className="text-3xl font-bold text-[#071429] mt-1">{tutes.length}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Announcements</p>
                    <p className="text-xl font-bold text-[#071429] mt-1">{announcements.length}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Contact Inquiries</p>
                    <p className="text-xl font-bold text-[#071429] mt-1">{messages.length}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5" />
                      Payment Gateway
                    </p>
                    <p className="text-sm font-semibold text-amber-700 mt-1.5">
                      PayHere Pending Integration
                    </p>
                  </div>
                </div>
              </div>
            )}

            {section === 'registrations' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={regSearch}
                      onChange={(e) => setRegSearch(e.target.value)}
                      placeholder="Search by student name, email, phone, or school..."
                      className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <select
                    value={regStatusFilter}
                    onChange={(e) =>
                      setRegStatusFilter(e.target.value as 'all' | 'pending' | 'approved' | 'rejected')
                    }
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[780px] text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                          <th className="py-3 px-4">Student</th>
                          <th className="py-3 px-3">Grade / Mode</th>
                          <th className="py-3 px-3">Preferred Class</th>
                          <th className="py-3 px-3">School</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-4 text-right">Review</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredRegs.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="py-10 text-center text-slate-500">
                              No student registrations found.
                            </td>
                          </tr>
                        ) : (
                          filteredRegs.map((reg) => (
                            <tr key={reg.id}>
                              <td className="py-3 px-4">
                                <p className="font-semibold text-[#071429]">{reg.fullName}</p>
                                <p className="text-xs text-slate-500 tabular-nums">
                                  {reg.mobile} · {reg.email}
                                </p>
                              </td>
                              <td className="py-3 px-3">
                                {reg.grade} · <span className="capitalize">{reg.classType}</span>
                              </td>
                              <td className="py-3 px-3 text-xs text-slate-700">
                                {reg.preferredClassName}
                              </td>
                              <td className="py-3 px-3 text-xs text-slate-600">{reg.school}</td>
                              <td className="py-3 px-3 capitalize font-semibold">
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
                              <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleReview(reg, 'approved')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleReview(reg, 'rejected')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  Reject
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
            )}

            {section === 'students' && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px] text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-3">Grade</th>
                        <th className="py-3 px-3">Physical Access</th>
                        <th className="py-3 px-3">Online Zoom Access</th>
                        <th className="py-3 px-3">PDF Tutes Access</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {students.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-slate-500">
                            Approve a registration to add students here and control access permissions.
                          </td>
                        </tr>
                      ) : (
                        students.map((st) => (
                          <tr key={st.uid}>
                            <td className="py-3 px-4">
                              <p className="font-semibold text-[#071429]">{st.fullName}</p>
                              <p className="text-xs text-slate-500">{st.email}</p>
                            </td>
                            <td className="py-3 px-3">{st.grade}</td>
                            {(
                              [
                                'hasPhysicalAccess',
                                'hasOnlineAccess',
                                'hasTutesAccess',
                              ] as const
                            ).map((field) => (
                              <td key={field} className="py-3 px-3">
                                <button
                                  type="button"
                                  onClick={() => void handleTogglePerm(st, field)}
                                  className={`px-3 py-1 rounded text-xs font-semibold border transition-colors ${
                                    st[field]
                                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                      : 'bg-slate-100 border-slate-300 text-slate-600'
                                  }`}
                                >
                                  {st[field] ? 'Enabled' : 'Locked'}
                                </button>
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {section === 'classes' && <ClassesPanel classes={classes} onNotify={notify} onRefresh={loadAll} />}
            {section === 'zoom' && <ZoomPanel zoomLinks={zoomLinks} onNotify={notify} onRefresh={loadAll} />}
            {section === 'tutes' && <TutesPanel tutes={tutes} onNotify={notify} onRefresh={loadAll} />}
            {section === 'videos' && <RecordedVideosPanel videos={videos} onNotify={notify} onRefresh={loadAll} />}
            {section === 'youtube' && <YoutubePanel videos={ytVideos} onNotify={notify} onRefresh={loadAll} />}
            {section === 'timetable' && <TimetablePanel entries={timetable} onNotify={notify} onRefresh={loadAll} />}
            {section === 'announcements' && <AnnouncementsPanel items={announcements} onNotify={notify} onRefresh={loadAll} />}
            {section === 'messages' && (
              <MessagesAndPaymentsPanel
                messages={messages}
                payments={payments}
                onNotify={notify}
                onRefresh={loadAll}
              />
            )}
            {section === 'settings' && <AdminSettingsPanel onNotify={notify} />}
          </>
        )}
      </main>
    </div>
  );
}
