import { useEffect, useMemo, useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { fetchAnnouncements } from '../lib/firestoreService';
import { Announcement, ANNOUNCEMENT_CATEGORIES } from '../types/platform';

export function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    void fetchAnnouncements()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((a) => {
      const matchCat = category === 'All' || a.category === category;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q) ||
        a.grade.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, search, category]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-semibold text-[#2196D2]">Notices &amp; Updates</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
          Announcements
        </h1>
        <p className="text-[#64748B] leading-relaxed">
          Stay updated with new classes, exam notices, schedule changes, new PDFs, and lesson releases.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#2196D2] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search announcements..."
            aria-label="Search announcements"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] placeholder:text-[#64748B]/70 text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter announcements by category"
          className="px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
        >
          <option value="All">All Categories</option>
          {ANNOUNCEMENT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 edu-card rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="edu-card rounded-2xl p-10 text-center space-y-3">
          <Bell className="w-9 h-9 text-[#2196D2] mx-auto" />
          <h2 className="text-lg font-bold text-[#183153]">No announcements found</h2>
          <p className="text-sm text-[#64748B] max-w-md mx-auto">
            Important class updates published through the Admin Dashboard will be displayed here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`edu-card rounded-2xl p-6 space-y-2 ${
                item.isImportant ? 'border-[#2196D2]/60 ring-1 ring-[#DDF2FF]' : ''
              }`}
            >
              <p className="text-xs text-[#2196D2] font-medium tabular-nums">
                {item.isImportant ? 'Important · ' : ''}
                {item.category} · {item.grade} · {item.publishedAt}
              </p>
              <h2 className="text-lg font-bold text-[#183153]">{item.title}</h2>
              <p className="text-sm text-[#64748B] leading-relaxed whitespace-pre-line font-sinhala">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
