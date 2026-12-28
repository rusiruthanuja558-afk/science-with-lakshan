import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, MessageCircle, PlayCircle, Search, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProtectedRecordedVideos } from '../lib/firestoreService';
import { GRADE_OPTIONS, RecordedVideo } from '../types/platform';
import { extractYoutubeId, formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';

export function VideosPage() {
  const { user, studentRecord, isAdmin, authReady, settings } = useAuth();
  const [videos, setVideos] = useState<RecordedVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState<RecordedVideo | null>(null);

  const authorized = Boolean(
    isAdmin || studentRecord?.hasOnlineAccess || studentRecord?.hasTutesAccess
  );
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like to inquire about recorded O/L Science video lessons.'
  );

  useEffect(() => {
    if (!authReady) return;
    if (!authorized) {
      setLoading(false);
      setVideos([]);
      return;
    }
    setLoading(true);
    void fetchProtectedRecordedVideos()
      .then(setVideos)
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, [authReady, authorized]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return videos.filter((v) => {
      const matchGrade = gradeFilter === 'All' || v.grade === gradeFilter;
      const matchQ =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        (v.description || '').toLowerCase().includes(q);
      return matchGrade && matchQ;
    });
  }, [videos, search, gradeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-semibold text-[#2196D2]">Recorded Lessons</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
          Video Lessons
        </h1>
        <p className="text-[#64748B] leading-relaxed">
          Replay recorded Science lessons organized by grade and topic. Protected lesson recordings are restricted to approved registered students.
        </p>
      </div>

      {!authorized ? (
        <div className="edu-card rounded-2xl p-8 sm:p-10 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#183153]">Approved Students Only</h2>
              <p className="text-sm text-[#64748B] max-w-xl leading-relaxed">
                {settings.studentLoginEnabled
                  ? 'Sign in with an approved account to stream recorded class lessons. Looking for free public lessons? Visit our '
                  : 'Student Login is currently disabled. Recorded class replays are shared directly by the teacher with enrolled students. Looking for free public lessons? Visit our '}
                <Link to="/youtube" className="text-[#2196D2] font-semibold underline underline-offset-4">
                  YouTube Videos
                </Link>{' '}
                page.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {settings.studentLoginEnabled ? (
              <>
                <Link
                  to={user ? '/student' : '/login'}
                  className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  {user ? 'Student Portal' : 'Student Login'}
                </Link>
                <Link
                  to="/register?type=online"
                  className="px-5 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
                >
                  Register for Classes
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register?type=online"
                  className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  Register for Classes
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
                >
                  <MessageCircle className="w-4 h-4 text-[#2196D2]" />
                  Contact on WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#2196D2] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search video lessons..."
                aria-label="Search recorded lessons"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
              />
            </div>
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              aria-label="Filter recorded lessons by grade"
              className="px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
            >
              <option value="All">All Grades</option>
              {GRADE_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="edu-card rounded-2xl p-8">
              <p className="text-base font-bold text-[#183153]">No recorded video lessons yet</p>
              <p className="text-sm text-[#64748B] mt-1">
                Recorded lessons added by the teacher through the Admin Dashboard will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((video) => {
                const thumb = sanitizeSafeUrl(video.thumbnailUrl);
                return (
                  <article
                    key={video.id}
                    className="edu-card rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="text-left group"
                    >
                      <div className="relative aspect-video bg-[#F0F9FF] flex items-center justify-center overflow-hidden border-b border-[#DDF2FF]">
                        {thumb ? (
                          <img
                            src={thumb}
                            alt={video.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <PlayCircle className="w-12 h-12 text-[#2196D2]" />
                        )}
                      </div>
                      <div className="p-5 space-y-1.5">
                        <p className="text-xs text-[#64748B] tabular-nums">
                          {video.grade} · {video.category}
                          {video.duration ? ` · ${video.duration}` : ''}
                        </p>
                        <h2 className="text-base font-bold text-[#183153] group-hover:text-[#2196D2] transition-colors">
                          {video.title}
                        </h2>
                        {video.description && (
                          <p className="text-sm text-[#64748B] line-clamp-2">{video.description}</p>
                        )}
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#183153]/35 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden border border-[#DDF2FF] shadow-2xl">
            <div className="px-5 py-4 bg-[#F0F9FF] border-b border-[#DDF2FF] flex items-center justify-between gap-4">
              <div>
                <h2 id="video-modal-title" className="text-base font-bold text-[#183153]">
                  {activeVideo.title}
                </h2>
                <p className="text-xs text-[#64748B]">
                  {activeVideo.grade} · {activeVideo.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#183153] hover:bg-[#DDF2FF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {(() => {
                const ytId = extractYoutubeId(activeVideo.videoUrl);
                const safeSrc = sanitizeSafeUrl(activeVideo.videoUrl);
                if (ytId) {
                  return (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                      title={activeVideo.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                if (safeSrc) {
                  return (
                    <video src={safeSrc} controls className="w-full h-full">
                      Your browser does not support video playback.
                    </video>
                  );
                }
                return (
                  <div className="w-full h-full flex items-center justify-center text-white text-sm">
                    Invalid video source URL.
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
