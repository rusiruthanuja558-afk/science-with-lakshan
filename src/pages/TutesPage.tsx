import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Lock, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProtectedTutes } from '../lib/firestoreService';
import { CLIENT_ASSETS, GRADE_OPTIONS, TuteResource } from '../types/platform';
import { sanitizeSafeUrl } from '../utils/validation';
import { PdfAdModal } from '../components/PdfAdModal';

export function TutesPage() {
  const { user, studentRecord, isAdmin, authReady, settings } = useAuth();
  const [tutes, setTutes] = useState<TuteResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [previewTute, setPreviewTute] = useState<{ title: string; url: string; subtitle: string } | null>(null);

  const authorized = Boolean(isAdmin || studentRecord?.hasTutesAccess);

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
        <p className="text-sm font-semibold text-[#1D4ED8]">Protected Resource Library</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#071429] tracking-tight">
          PDF Tutes &amp; Notes
        </h1>
        <p className="text-slate-600 leading-relaxed">
          Official lesson PDFs, revision sheets, and paper discussions are protected and available exclusively to approved registered students.
        </p>
      </div>

      {!authorized ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#071429] text-cyan-300 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#071429]">Student Authorization Required</h2>
              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                {user
                  ? 'Your student account does not yet have access to protected PDF tutes. If you recently submitted a registration form, please wait for the teacher to approve your enrollment.'
                  : 'Sign in with your registered student account to access protected PDF lesson notes and tutes.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={user ? '/student' : '/login'}
              className="px-5 py-2.5 rounded-lg bg-[#071429] text-white text-sm font-semibold hover:bg-[#13315C]"
            >
              {user ? 'View Student Portal' : 'Student Login'}
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-[#071429] text-sm font-semibold hover:bg-slate-50"
            >
              Register for Classes
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tutes by lesson name, title, or category..."
                aria-label="Search PDF tutes"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              aria-label="Filter tutes by grade"
              className="px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:border-[#1D4ED8] focus:outline-none"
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
                <div key={i} className="h-44 bg-white border border-slate-200 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <p className="text-base font-bold text-[#071429]">No PDF tutes available</p>
              <p className="text-sm text-slate-600 mt-1">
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
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs text-slate-500 tabular-nums">
                        {tute.grade} · {tute.category} · {tute.uploadDate}
                      </p>
                      <h2 className="text-base font-bold text-[#071429]">{tute.title}</h2>
                      <p className="text-xs font-medium text-[#1D4ED8]">{tute.lessonName}</p>
                      {tute.description && (
                        <p className="text-sm text-slate-600 leading-relaxed">{tute.description}</p>
                      )}
                    </div>
                    {safeUrl && (
                      <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewTute({
                              title: tute.title,
                              url: safeUrl,
                              subtitle: `${tute.grade} · ${tute.lessonName}`,
                            })
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#071429] text-white text-xs font-semibold hover:bg-[#13315C]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Preview
                        </button>
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-[#071429] text-xs font-semibold hover:bg-slate-50"
                        >
                          <Download className="w-3.5 h-3.5" />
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
      <section className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#071429]">
            Looking for the public class advertisement flyer?
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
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
          className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#071429] hover:bg-slate-50 whitespace-nowrap shrink-0"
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
