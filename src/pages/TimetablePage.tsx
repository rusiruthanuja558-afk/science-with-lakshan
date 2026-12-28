import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { fetchTimetables } from '../lib/firestoreService';
import { GRADE_OPTIONS, TimetableEntry, VERIFIED_POSTER_SCHEDULES } from '../types/platform';
import { sortTimetableByDay } from '../utils/validation';

export function TimetablePage() {
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<'all' | 'physical' | 'online'>('all');
  const [gradeFilter, setGradeFilter] = useState('All');

  useEffect(() => {
    void fetchTimetables()
      .then((rows) => setEntries(sortTimetableByDay(rows)))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredLive = useMemo(() => {
    return entries.filter((e) => {
      const matchType = typeFilter === 'all' || e.classType === typeFilter;
      const matchGrade = gradeFilter === 'All' || e.grade === gradeFilter;
      return matchType && matchGrade;
    });
  }, [entries, typeFilter, gradeFilter]);

  const filteredPoster = useMemo(() => {
    return sortTimetableByDay(
      VERIFIED_POSTER_SCHEDULES.filter((e) => {
        const matchType = typeFilter === 'all' || e.classType === typeFilter;
        const matchGrade = gradeFilter === 'All' || e.grade === gradeFilter;
        return matchType && matchGrade;
      })
    );
  }, [typeFilter, gradeFilter]);

  const showingLive = entries.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-semibold text-[#2196D2]">Weekly Schedule</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
            Class Timetable
          </h1>
          <p className="text-[#64748B] leading-relaxed">
            {showingLive
              ? 'Live timetable managed directly by Lakshan Hettiarachchi via the Admin Dashboard.'
              : 'Showing verified schedules printed on the official supplied class posters. Once the teacher publishes updates in the Admin Dashboard, they appear here live.'}
          </p>
        </div>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl btn-blue-gradient text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Register for a Class
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#F0F9FF] border border-[#DDF2FF] rounded-xl">
          {(['all', 'physical', 'online'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                typeFilter === t
                  ? 'btn-blue-gradient shadow-sm'
                  : 'text-[#64748B] hover:text-[#183153]'
              }`}
            >
              {t === 'all' ? 'All Classes' : t}
            </button>
          ))}
        </div>

        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          aria-label="Filter timetable by grade"
          className="px-3.5 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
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
        <div className="h-64 edu-card rounded-2xl animate-pulse" />
      ) : (
        <div className="edu-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-gradient-to-r from-[#2196D2] to-[#38BDF8] text-white text-xs font-semibold">
                  <th className="py-3.5 px-5">Class</th>
                  <th className="py-3.5 px-4">Grade</th>
                  <th className="py-3.5 px-4">Day</th>
                  <th className="py-3.5 px-4">Time</th>
                  <th className="py-3.5 px-4">Mode</th>
                  <th className="py-3.5 px-5">Location / Platform</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDF2FF] text-sm">
                {showingLive ? (
                  filteredLive.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 px-5 text-center text-[#64748B]">
                        No timetable rows match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filteredLive.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F0F9FF]/70 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-[#183153]">{row.className}</td>
                        <td className="py-3.5 px-4 text-[#183153]">{row.grade}</td>
                        <td className="py-3.5 px-4 text-[#183153]">{row.day}</td>
                        <td className="py-3.5 px-4 text-[#183153] font-mono text-xs tabular-nums whitespace-nowrap">
                          {row.startTime} – {row.endTime}
                        </td>
                        <td className="py-3.5 px-4 capitalize text-[#64748B]">{row.classType}</td>
                        <td className="py-3.5 px-5 text-[#64748B] font-sinhala">
                          {row.locationOrPlatform}
                        </td>
                      </tr>
                    ))
                  )
                ) : filteredPoster.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 px-5 text-center text-[#64748B]">
                      No matching schedules found on official class flyers.
                    </td>
                  </tr>
                ) : (
                  filteredPoster.map((row, idx) => (
                    <tr key={`${row.institute}-${row.grade}-${idx}`} className="hover:bg-[#F0F9FF]/70 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-[#183153]">
                        {row.grade} Science{row.groupLabel ? ` (${row.groupLabel})` : ''}
                      </td>
                      <td className="py-3.5 px-4 text-[#183153]">{row.grade}</td>
                      <td className="py-3.5 px-4 text-[#183153]">{row.day}</td>
                      <td className="py-3.5 px-4 text-[#183153] font-mono text-xs tabular-nums whitespace-nowrap">
                        {row.startTime} – {row.endTime}
                      </td>
                      <td className="py-3.5 px-4 capitalize text-[#64748B]">{row.classType}</td>
                      <td className="py-3.5 px-5 text-[#64748B] font-sinhala">
                        {row.institute}{' '}
                        <span className="text-xs text-[#64748B]/80 font-sans">· {row.sourceLabel}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {!showingLive && (
            <div className="px-5 py-3 bg-[#F0F9FF] border-t border-[#DDF2FF] flex items-center gap-2 text-xs text-[#64748B]">
              <Calendar className="w-4 h-4 text-[#2196D2] shrink-0" />
              <span>
                Source: Verified directly from the client-provided official Panhinda Haggalla poster and ISM Nittambuwa PDF flyer.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
