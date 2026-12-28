import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  FlaskConical,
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
  fetchExploreLessons,
  fetchExploreQuestions,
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
  ExploreLesson,
  ExploreQuestion,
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
import { AdminExplorePanel } from '../components/admin/AdminExplorePanel';
import { BrandLogo } from '../components/BrandLogo';

type AdminSection =
  | 'overview'
  | 'registrations'
  | 'students'
  | 'classes'
  | 'explore'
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
  { id: 'explore', label: 'Explore Science', icon: FlaskConical },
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
  const [exploreLessons, setExploreLessons] = useState<ExploreLesson[]>([]);
  const [exploreQuestions, setExploreQuestions] = useState<ExploreQuestion[]>([]);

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
      const [regs, std, cls, zm, tu, vid, yt, tt, ann, msg, pay, exL, exQ] = await Promise.all([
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
        fetchExploreLessons().catch(() => []),
        fetchExploreQuestions().catch(() => []),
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
      setExploreLessons(exL);
      setExploreQuestions(exQ);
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
        <div className="edu-card rounded-2xl p-8 text-center space-y-4">
          <Lock className="w-10 h-10 text-red-600 mx-auto" />
          <h1 className="text-2xl font-bold text-[#183153]">Administrator Access Required</h1>
          <p className="text-sm text-[#64748B]">
            This dashboard is restricted to verified Science with Lakshan administrator accounts. Student accounts cannot access administrative tools.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to="/student"
              className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              Go to Student Portal
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] hover:bg-[#F0F9FF] text-sm font-semibold"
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
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#F0F9FF] border-b lg:border-b-0 lg:border-r border-[#DDF2FF] text-[#183153] flex flex-col shrink-0">
        <div className="p-5 border-b border-[#DDF2FF] flex items-center gap-3">
          <BrandLogo size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#183153] truncate">Admin Console</p>
            <p className="text-xs text-[#2196D2] font-medium truncate">Science with Lakshan</p>
          </div>
        </div>

        <nav className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                section === id
                  ? 'btn-blue-gradient font-semibold'
                  : 'text-[#64748B] hover:bg-white hover:text-[#183153]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#DDF2FF] flex items-center justify-between gap-2">
          <Link to="/" className="text-xs font-medium text-[#2196D2] hover:text-[#183153] underline underline-offset-4">
            Public Site
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#183153]"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 space-y-6 min-w-0 bg-white">
        {toast && (
          <div
            role="status"
            className={`px-4 py-3 rounded-xl text-sm font-medium border ${
              toast.isError
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {toast.text}
          </div>
        )}

        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDF2FF] pb-4">
          <div>
            <p className="text-xs text-[#64748B]">Signed in as {user.email}</p>
            <h1 className="text-2xl font-extrabold text-[#183153] tracking-tight">
              {NAV_ITEMS.find((i) => i.id === section)?.label}
            </h1>
          </div>
          <Link
            to="/student"
            className="px-3.5 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF] text-xs font-semibold text-[#183153] hover:bg-[#DDF2FF] transition-colors"
          >
            Preview Student View
          </Link>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {section === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Pending Approvals</p>
                    <p className="text-3xl font-bold text-[#2196D2] mt-1">{pendingCount}</p>
                  </div>
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Approved Students</p>
                    <p className="text-3xl font-bold text-[#183153] mt-1">{students.length}</p>
                  </div>
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Active Classes</p>
                    <p className="text-3xl font-bold text-[#183153] mt-1">{classes.length}</p>
                  </div>
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Protected Tutes</p>
                    <p className="text-3xl font-bold text-[#183153] mt-1">{tutes.length}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Announcements</p>
                    <p className="text-xl font-bold text-[#183153] mt-1">{announcements.length}</p>
                  </div>
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B]">Contact Inquiries</p>
                    <p className="text-xl font-bold text-[#183153] mt-1">{messages.length}</p>
                  </div>
                  <div className="edu-card rounded-2xl p-5">
                    <p className="text-xs text-[#64748B] flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5 text-[#2196D2]" />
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
                    <Search className="w-4 h-4 text-[#2196D2] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={regSearch}
                      onChange={(e) => setRegSearch(e.target.value)}
                      placeholder="Search by student name, email, phone, or school..."
                      className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153]"
                    />
                  </div>
                  <select
                    value={regStatusFilter}
                    onChange={(e) =>
                      setRegStatusFilter(e.target.value as 'all' | 'pending' | 'approved' | 'rejected')
                    }
                    className="px-3 py-2 rounded-xl border border-[#DDF2FF] bg-white text-sm text-[#183153]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div className="edu-card rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[780px] text-sm">
                      <thead>
                        <tr className="bg-[#F0F9FF] border-b border-[#DDF2FF] text-xs text-[#64748B]">
                          <th className="py-3 px-4">Student</th>
                          <th className="py-3 px-3">Grade / Mode</th>
                          <th className="py-3 px-3">Preferred Class</th>
                          <th className="py-3 px-3">School</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-4 text-right">Review</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDF2FF]">
                        {filteredRegs.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="py-10 text-center text-[#64748B]">
                              No student registrations found.
                            </td>
                          </tr>
                        ) : (
                          filteredRegs.map((reg) => (
                            <tr key={reg.id} className="hover:bg-[#F0F9FF]/40">
                              <td className="py-3 px-4">
                                <p className="font-semibold text-[#183153]">{reg.fullName}</p>
                                <p className="text-xs text-[#64748B] tabular-nums">
                                  {reg.mobile} · {reg.email}
                                </p>
                              </td>
                              <td className="py-3 px-3 text-[#183153]">
                                {reg.grade} · <span className="capitalize">{reg.classType}</span>
                              </td>
                              <td className="py-3 px-3 text-xs text-[#64748B]">
                                {reg.preferredClassName}
                              </td>
                              <td className="py-3 px-3 text-xs text-[#64748B]">{reg.school}</td>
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
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleReview(reg, 'rejected')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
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
              <div className="edu-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px] text-sm">
                    <thead>
                      <tr className="bg-[#F0F9FF] border-b border-[#DDF2FF] text-xs text-[#64748B]">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-3">Grade</th>
                        <th className="py-3 px-3">Physical Access</th>
                        <th className="py-3 px-3">Online Zoom Access</th>
                        <th className="py-3 px-3">PDF Tutes Access</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDF2FF]">
                      {students.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-[#64748B]">
                            Approve a registration to add students here and control access permissions.
                          </td>
                        </tr>
                      ) : (
                        students.map((st) => (
                          <tr key={st.uid} className="hover:bg-[#F0F9FF]/40">
                            <td className="py-3 px-4">
                              <p className="font-semibold text-[#183153]">{st.fullName}</p>
                              <p className="text-xs text-[#64748B]">{st.email}</p>
                            </td>
                            <td className="py-3 px-3 text-[#183153]">{st.grade}</td>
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
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                                    st[field]
                                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                      : 'bg-[#F0F9FF] border-[#DDF2FF] text-[#64748B]'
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
            {section === 'explore' && (
              <AdminExplorePanel
                remoteLessons={exploreLessons}
                remoteQuestions={exploreQuestions}
                onNotify={notify}
                onRefresh={loadAll}
              />
            )}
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
