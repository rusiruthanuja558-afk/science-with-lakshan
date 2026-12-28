import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Download, FileText, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchClasses } from '../lib/firestoreService';
import { CLIENT_ASSETS, GRADE_OPTIONS, ScienceClass } from '../types/platform';
import { sanitizeSafeUrl } from '../utils/validation';
import { PdfAdModal } from '../components/PdfAdModal';

export function PhysicalClassesPage() {
  const { settings } = useAuth();
  const [classes, setClasses] = useState<ScienceClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    void fetchClasses()
      .then((rows) => setClasses(rows.filter((c) => c.classType === 'physical' && c.isActive)))
      .catch(() => setClasses([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    selectedGrade === 'All' ? classes : classes.filter((c) => c.grade === selectedGrade);
  const posterImage = sanitizeSafeUrl(settings.promoPosterUrl) || CLIENT_ASSETS.classPosterImage;
  const promoPdf = sanitizeSafeUrl(settings.promoPdfUrl) || CLIENT_ASSETS.classAdPdf;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#2196D2]">In-Person Instruction</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
            Physical Classes
          </h1>
          <p className="text-[#64748B] leading-relaxed">
            Sinhala medium Ordinary Level Science physical classes. Active institutes, days, and timings are updated directly by the teacher through the Admin Dashboard.
          </p>
        </div>
        <Link
          to="/register?type=physical"
          className="btn-blue-gradient inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Register for Physical Class
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Interactive Grade Filter */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#F0F9FF] border border-[#DDF2FF] p-1 rounded-xl w-fit">
        {['All', ...GRADE_OPTIONS].map((grade) => (
          <button
            key={grade}
            type="button"
            onClick={() => setSelectedGrade(grade)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedGrade === grade
                ? 'bg-white text-[#2196D2] shadow-[0_2px_8px_-2px_rgba(33,150,210,0.22)]'
                : 'text-[#64748B] hover:text-[#183153]'
            }`}
          >
            {grade}
          </button>
        ))}
      </div>

      {/* Live Firestore Physical Classes */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="edu-card rounded-2xl p-8 space-y-3">
          <h2 className="text-lg font-bold text-[#183153]">
            {selectedGrade === 'All'
              ? 'No physical class entries published yet'
              : `No active physical class published for ${selectedGrade}`}
          </h2>
          <p className="text-sm text-[#64748B] max-w-2xl">
            You can view the official class posters below or submit a registration inquiry specifying your preferred grade and institute. The teacher can publish live schedules directly from the Admin Dashboard.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cls) => (
            <article
              key={cls.id}
              className="edu-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <p className="text-xs text-[#64748B]">
                  {cls.grade}
                  {cls.groupLabel ? ` · ${cls.groupLabel}` : ''} · {cls.medium}
                </p>
                <h2 className="text-lg font-bold text-[#183153]">{cls.title}</h2>
                {cls.description && (
                  <p className="text-sm text-[#64748B] leading-relaxed">{cls.description}</p>
                )}
                <div className="pt-2 space-y-1.5 text-sm text-[#183153]">
                  <p className="flex items-center gap-2 font-sinhala">
                    <MapPin className="w-4 h-4 text-[#2196D2] shrink-0" />
                    <span>{cls.location}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Calendar className="w-4 h-4 text-[#2196D2] shrink-0" />
                    <span>
                      {cls.day} · {cls.startTime} – {cls.endTime}
                    </span>
                  </p>
                </div>
              </div>
              <Link
                to={`/register?type=physical&classId=${encodeURIComponent(cls.id)}&grade=${encodeURIComponent(cls.grade)}`}
                className="btn-blue-gradient inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold"
              >
                Register for this Class
              </Link>
            </article>
          ))}
        </div>
      )}

      {/* Official Promotional Posters (Real client assets) */}
      <section className="pt-8 border-t border-[#DDF2FF] space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#183153]">Official Promotional Flyers</h2>
          <p className="text-sm text-[#64748B] mt-1">
            Client-supplied class posters for reference (promotional advertisements, not lesson notes).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="edu-card rounded-2xl overflow-hidden flex flex-col">
            <img
              src={posterImage}
              alt="Official Panhinda Haggalla class poster"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-96 object-contain bg-[#F0F9FF]/40"
            />
            <div className="p-4 border-t border-[#DDF2FF] flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#183153]">Panhinda Higher Education Institute</p>
                <p className="text-xs text-[#64748B]">Haggalla · Grades 9, 10 &amp; 11 Poster</p>
              </div>
              <a
                href={posterImage}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF] text-xs font-semibold text-[#183153] hover:bg-[#DDF2FF]"
              >
                <Download className="w-3.5 h-3.5 text-[#2196D2]" />
                Download
              </a>
            </div>
          </div>

          <div className="edu-card rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Promotional Resource · PDF Advertisement</p>
                <h3 className="text-xl font-bold text-[#183153] mt-1">
                  ISM Nittambuwa 2027 Class Flyer
                </h3>
                <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                  Preview or download the official PDF advertisement containing Grade 6–11 and Grade 11 Paper Class session details at ISM Nittambuwa.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-6">
              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="btn-blue-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
              >
                <FileText className="w-4 h-4" />
                Preview PDF
              </button>
              <a
                href={promoPdf}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-white text-[#183153] text-sm font-semibold hover:bg-[#F0F9FF]"
              >
                <Download className="w-4 h-4 text-[#2196D2]" />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      <PdfAdModal
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        title="ISM Nittambuwa 2027 Class Advertisement"
        subtitle="Promotional Flyer (PDF)"
        pdfUrl={promoPdf}
      />
    </div>
  );
}
