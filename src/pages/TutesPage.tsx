import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Lock, MessageCircle, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProtectedTutes } from '../lib/firestoreService';
import { CLIENT_ASSETS, GRADE_OPTIONS, TuteResource } from '../types/platform';
import { formatWhatsAppUrl, sanitizeSafeUrl } from '../utils/validation';
import { PdfAdModal } from '../components/PdfAdModal';

export function TutesPage() {
  const { user, studentRecord, isAdmin, authReady, settings } = useAuth();
  const [tutes, setTutes] = useState<TuteResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [previewTute, setPreviewTute] = useState<{ title: string; url: string; subtitle: string } | null>(null);

  const authorized = Boolean(isAdmin || studentRecord?.hasTutesAccess);
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like to inquire about O/L Science PDF tutes and lesson notes.'
  );

  useEffect(() => {
    if (!authReady) return;
    if (!authorized) {
      setLoading(false);
      setTutes([]);
      return;
    }
    setLoading(true);
    void fetchProtectedTutes()
      .then(setTutes)
      .catch(() => setTutes([]))
      .finally(() => setLoading(false));
  }, [authReady, authorized]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tutes.filter((t) => {
      const matchGrade = gradeFilter === 'All' || t.grade === gradeFilter;
      const matchQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.lessonName.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q);
      return matchGrade && matchQ;
    });
  }, [tutes, search, gradeFilter]);

  const promoPdf = sanitizeSafeUrl(settings.promoPdfUrl) || CLIENT_ASSETS.classAdPdf;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-semibold text-[#2196D2]">Protected Resource Library</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
          PDF Tutes &amp; Notes
        </h1>
        <p className="text-[#64748B] leading-relaxed">
          Official lesson PDFs, revision sheets, and paper discussions are protected and available exclusively to approved registered students.
        </p>
      </div>

      {!authorized ? (
        <div className="edu-card rounded-2xl p-8 sm:p-10 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#183153]">
                {settings.studentLoginEnabled
                  ? 'Student Authorization Required'
                  : 'Shared with Enrolled Students'}
              </h2>
              <p className="text-sm text-[#64748B] max-w-xl leading-relaxed">
                {settings.studentLoginEnabled
                  ? user
                    ? 'Your student account does not yet have access to protected PDF tutes. If you recently submitted a registration form, please wait for the teacher to approve your enrollment.'
                    : 'Sign in with your registered student account to access protected PDF lesson notes and tutes.'
                  : 'Student Login is currently disabled. Protected lesson PDFs and tutes are shared directly by the teacher with enrolled students — register for classes or reach out on WhatsApp for details.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {settings.studentLoginEnabled ? (
              <>
                <Link
                  to={user ? '/student' : '/login'}
                  className="btn-blue-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  {user ? 'View Student Portal' : 'Student Login'}
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
                >
                  Register for Classes
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register"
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
                placeholder="Search tutes by lesson name, title, or category..."
                aria-label="Search PDF tutes"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
              />
            </div>
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              aria-label="Filter tutes by grade"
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
                <div key={i} className="h-44 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="edu-card rounded-2xl p-8">
              <p className="text-base font-bold text-[#183153]">No PDF tutes available</p>
              <p className="text-sm text-[#64748B] mt-1">
                {tutes.length === 0
                  ? 'Lesson PDFs uploaded by the teacher via the Admin Dashboard will appear here.'
                  : 'No tutes match your current search or grade filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tute) => {
                const safeUrl = sanitizeSafeUrl(tute.downloadUrl);
                return (
                  <article
                    key={tute.id}
                    className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {tute.grade} · {tute.category} · {tute.uploadDate}
                      </p>
                      <h2 className="text-base font-bold text-[#183153]">{tute.title}</h2>
                      <p className="text-xs font-medium text-[#2196D2]">{tute.lessonName}</p>
                      {tute.description && (
                        <p className="text-sm text-[#64748B] leading-relaxed">{tute.description}</p>
                      )}
                    </div>
                    {safeUrl && (
                      <div className="flex items-center gap-2 pt-3 border-t border-[#DDF2FF]">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewTute({
                              title: tute.title,
                              url: safeUrl,
                              subtitle: `${tute.grade} · ${tute.lessonName}`,
                            })
                          }
                          className="btn-blue-gradient flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Preview
                        </button>
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-xs font-semibold hover:bg-[#F0F9FF]"
                        >
                          <Download className="w-3.5 h-3.5 text-[#2196D2]" />
                          PDF
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Separated Public Promotional Advertisement */}
      <section className="pt-8 border-t border-[#DDF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#183153]">
            Looking for the public class advertisement flyer?
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5">
            The ISM Nittambuwa promotional PDF is publicly available separately and is not classified as lesson notes.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setPreviewTute({
              title: 'ISM Nittambuwa 2027 Class Advertisement',
              url: promoPdf,
              subtitle: 'Public Promotional Flyer (PDF)',
            })
          }
          className="px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF] text-sm font-semibold text-[#183153] hover:bg-[#DDF2FF] whitespace-nowrap shrink-0"
        >
          View Advertisement PDF
        </button>
      </section>

      <PdfAdModal
        open={Boolean(previewTute)}
        onClose={() => setPreviewTute(null)}
        title={previewTute?.title || ''}
        subtitle={previewTute?.subtitle}
        pdfUrl={previewTute?.url || ''}
      />
    </div>
  );
}
