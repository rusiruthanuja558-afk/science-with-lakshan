import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Lock, MessageCircle, PlayCircle, ShieldCheck, Video } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchClasses, fetchProtectedZoomLinks } from '../lib/firestoreService';
import { ScienceClass, ZoomLink } from '../types/platform';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';

export function OnlineClassesPage() {
  const { settings, user, studentRecord, isAdmin } = useAuth();
  const [classes, setClasses] = useState<ScienceClass[]>([]);
  const [zoomLinks, setZoomLinks] = useState<ZoomLink[]>([]);
  const [loading, setLoading] = useState(true);

  const canViewZoom = Boolean(isAdmin || studentRecord?.hasOnlineAccess);
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like to inquire about Online Science Zoom class links.'
  );

  useEffect(() => {
    void fetchClasses()
      .then((rows) => setClasses(rows.filter((c) => c.classType === 'online' && c.isActive)))
      .catch(() => setClasses([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!canViewZoom) {
      setZoomLinks([]);
      return;
    }
    void fetchProtectedZoomLinks()
      .then(setZoomLinks)
      .catch(() => setZoomLinks([]));
  }, [canViewZoom]);

  return (
    <div className="space-y-14 pb-20">
      {/* Light blue header band */}
      <section className="bg-gradient-to-br from-white via-[#F0F9FF] to-[#DDF2FF]/65 text-[#183153] border-b border-[#DDF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#2196D2]">Zoom Live Learning</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#183153]">
              Online Classes
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">{settings.onlineOverview}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/register?type=online"
                className="btn-blue-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold"
              >
                Register for Online Classes
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F0F9FF] border border-[#DDF2FF] text-[#183153] text-sm font-semibold transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-[#2196D2]" />
                Recorded Lessons
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Protected Zoom Access Section */}
        <section className="edu-card rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                canViewZoom
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-[#F0F9FF] text-[#2196D2] border border-[#DDF2FF]'
              }`}
            >
              {canViewZoom ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#183153]">Protected Zoom Meeting Links</h2>
              <p className="text-sm text-[#64748B] mt-1">
                {canViewZoom
                  ? 'Your account is authorized to view active Zoom meeting links below.'
                  : settings.studentLoginEnabled
                  ? 'Private Zoom meeting URLs and passcodes are never exposed publicly. Sign in with an approved Online Class student account to unlock access.'
                  : 'Private Zoom meeting URLs and passcodes are never exposed publicly. Student Login is currently disabled — register online or contact the teacher on WhatsApp to receive class links directly.'}
              </p>
            </div>
          </div>

          {!canViewZoom ? (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {settings.studentLoginEnabled ? (
                <>
                  <Link
                    to={user ? '/student' : '/login'}
                    className="btn-blue-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    {user ? 'Check Approval Status' : 'Student Login'}
                  </Link>
                  <Link
                    to="/register?type=online"
                    className="text-sm font-semibold text-[#2196D2] hover:underline underline-offset-4"
                  >
                    Submit online registration
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/register?type=online"
                    className="btn-blue-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Register Online
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#2196D2]" />
                    Contact on WhatsApp
                  </a>
                </>
              )}
            </div>
          ) : zoomLinks.length === 0 ? (
            <p className="text-sm text-[#64748B] border-t border-[#DDF2FF] pt-4">
              No Zoom links have been published yet. Check back before your next scheduled session.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {zoomLinks.map((item) => {
                const safeMeeting = sanitizeSafeUrl(item.meetingUrl);
                return (
                  <div
                    key={item.id}
                    className="border border-[#DDF2FF] rounded-xl p-5 bg-[#F0F9FF] space-y-2.5"
                  >
                    <p className="text-xs font-medium text-[#2196D2]">{item.grade}</p>
                    <h3 className="text-base font-bold text-[#183153]">{item.className}</h3>
                    {item.scheduleNote && (
                      <p className="text-xs text-[#64748B]">{item.scheduleNote}</p>
                    )}
                    <div className="text-xs text-[#183153] font-mono tabular-nums space-y-0.5">
                      {item.meetingId && <p>Meeting ID: {item.meetingId}</p>}
                      {item.passcode && <p>Passcode: {item.passcode}</p>}
                    </div>
                    {safeMeeting && (
                      <a
                        href={safeMeeting}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-blue-gradient inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-xl text-xs font-semibold"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Zoom Session
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Public Online Class Schedules */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#183153]">Online Class Batches</h2>
            <p className="text-sm text-[#64748B] mt-1">
              Schedules are maintained live by the teacher through the Admin Dashboard.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="h-44 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : classes.length === 0 ? (
            <div className="edu-card rounded-2xl p-8 space-y-2">
              <p className="text-base font-bold text-[#183153]">
                No online Zoom batches published yet
              </p>
              <p className="text-sm text-[#64748B]">
                Register your interest for online classes and you will be notified once the teacher confirms the batch schedule.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classes.map((cls) => (
                <article
                  key={cls.id}
                  className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-[#64748B]">
                      {cls.grade} · Zoom Online · {cls.medium}
                    </p>
                    <h3 className="text-lg font-bold text-[#183153]">{cls.title}</h3>
                    {cls.description && (
                      <p className="text-sm text-[#64748B] leading-relaxed">{cls.description}</p>
                    )}
                    <p className="flex items-center gap-2 text-sm text-[#183153] pt-1 tabular-nums">
                      <Calendar className="w-4 h-4 text-[#2196D2] shrink-0" />
                      <span>
                        {cls.day} · {cls.startTime} – {cls.endTime}
                      </span>
                    </p>
                  </div>
                  <Link
                    to={`/register?type=online&classId=${encodeURIComponent(cls.id)}&grade=${encodeURIComponent(cls.grade)}`}
                    className="btn-blue-gradient inline-flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Register Online
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
