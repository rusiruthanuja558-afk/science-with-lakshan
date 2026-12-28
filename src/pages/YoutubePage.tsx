import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, Youtube } from 'lucide-react';
import { fetchYoutubeVideos } from '../lib/firestoreService';
import { GRADE_OPTIONS, YoutubeVideo } from '../types/platform';
import { sanitizeSafeUrl } from '../utils/validation';

export function YoutubePage() {
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');

  useEffect(() => {
    void fetchYoutubeVideos()
      .then(setVideos)
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, []);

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
        <p className="text-sm font-semibold text-[#2196D2]">Public Lessons</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
          YouTube Videos
        </h1>
        <p className="text-[#64748B] leading-relaxed">
          Free public Ordinary Level Science explanations and revision videos shared by Lakshan Hettiarachchi.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#2196D2] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search YouTube videos..."
            aria-label="Search YouTube videos"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-sm text-[#183153] focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          aria-label="Filter YouTube videos by grade"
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
            <div key={i} className="h-72 bg-[#F0F9FF] border border-[#DDF2FF] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="edu-card rounded-2xl p-10 text-center space-y-3">
          <Youtube className="w-10 h-10 text-[#2196D2] mx-auto" />
          <h2 className="text-lg font-bold text-[#183153]">No YouTube videos added yet</h2>
          <p className="text-sm text-[#64748B] max-w-md mx-auto">
            YouTube lessons added by the teacher inside the Admin Dashboard will be embedded here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video) => {
            const safeUrl = sanitizeSafeUrl(video.youtubeUrl);
            return (
              <article
                key={video.id}
                className="edu-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-video bg-[#F0F9FF]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}`}
                    title={video.title}
                    loading="lazy"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {video.grade} · {video.category} · {video.publishedAt}
                    </p>
                    <h2 className="text-base font-bold text-[#183153]">{video.title}</h2>
                    {video.description && (
                      <p className="text-sm text-[#64748B] leading-relaxed">{video.description}</p>
                    )}
                  </div>
                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2196D2] hover:underline underline-offset-4"
                    >
                      Watch on YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
