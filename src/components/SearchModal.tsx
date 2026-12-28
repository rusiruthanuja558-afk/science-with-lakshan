import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  Bell,
  BookOpen,
  Calendar,
  Compass,
  Dna,
  FileText,
  FlaskConical,
  Search,
  X,
} from 'lucide-react';
import { OL_SYLLABUS_LESSONS } from '../data/olScienceSyllabus';
import {
  fetchAnnouncements,
  fetchClasses,
  fetchExploreLessons,
  fetchYoutubeVideos,
} from '../lib/firestoreService';
import { Announcement, ExploreLesson, ScienceClass, YoutubeVideo } from '../types/platform';
import { mergeBaselineAndCustomLessons } from '../utils/quizLogic';
import { SearchResultItem, searchPlatformContent } from '../utils/siteSearch';

const QUICK_SUGGESTIONS = [
  'Photosynthesis',
  'Plant Cell',
  'Atomic Structure',
  'Chemical Bonds',
  'Motion',
  'ප්‍රවේණිය',
  'Timetable',
  'PDF Tutes',
];

function getResultIcon(item: SearchResultItem) {
  if (item.subject === 'biology') return Dna;
  if (item.subject === 'chemistry') return FlaskConical;
  if (item.subject === 'physics') return Atom;
  if (item.category === 'announcement') return Bell;
  if (item.category === 'class') return Calendar;
  if (item.category === 'resource') return FileText;
  if (item.category === 'topic') return Compass;
  return BookOpen;
}

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [remoteLessons, setRemoteLessons] = useState<ExploreLesson[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [youtubeVideos, setYoutubeVideos] = useState<YoutubeVideo[]>([]);
  const [classes, setClasses] = useState<ScienceClass[]>([]);
  const [loadedOnce, setLoadedOnce] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    if (!loadedOnce) {
      setLoadedOnce(true);
      void Promise.all([
        fetchExploreLessons().catch(() => []),
        fetchAnnouncements().catch(() => []),
        fetchYoutubeVideos().catch(() => []),
        fetchClasses().catch(() => []),
      ]).then(([lessons, anns, yts, cls]) => {
        setRemoteLessons(lessons);
        setAnnouncements(anns);
        setYoutubeVideos(yts);
        setClasses(cls);
      });
    }
  }, [open, loadedOnce]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const mergedLessons = useMemo(
    () => mergeBaselineAndCustomLessons(OL_SYLLABUS_LESSONS, remoteLessons),
    [remoteLessons]
  );

  const results = useMemo(
    () =>
      searchPlatformContent(
        query,
        {
          lessons: mergedLessons,
          announcements,
          youtubeVideos,
          classes,
        },
        { limit: 16 }
      ),
    [query, mergedLessons, announcements, youtubeVideos, classes]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectItem = (item: SearchResultItem) => {
    onClose();
    setQuery('');
    navigate(item.to);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) selectItem(target);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#183153]/30 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search lessons, topics, and learning resources"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white border border-[#DDF2FF] rounded-2xl shadow-[0_24px_60px_-20px_rgba(24,49,83,0.28)] overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#DDF2FF] bg-[#F0F9FF]/60 focus-within:border-[#2196D2]/60 transition-colors">
              <Search className="w-5 h-5 text-[#2196D2] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search lessons, Sinhala topics, definitions, or resources..."
                aria-label="Search Science with Lakshan"
                className="flex-1 bg-transparent text-sm sm:text-base text-[#183153] placeholder:text-[#64748B] focus:outline-none focus-visible:outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="text-xs font-semibold text-[#64748B] hover:text-[#183153] px-2 py-1 rounded-lg hover:bg-white transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#183153] hover:bg-[#DDF2FF]/70 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results / Suggestions Body */}
            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5 space-y-4">
              {!query.trim() ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#64748B] mb-2.5">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SUGGESTIONS.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setQuery(term)}
                          className="px-3 py-1.5 rounded-lg bg-[#F0F9FF] hover:bg-[#DDF2FF] text-[#183153] border border-[#DDF2FF] text-xs font-semibold font-sinhala transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#DDF2FF] pt-4">
                    <p className="text-xs font-semibold text-[#64748B] mb-2.5">
                      Quick Destinations
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { label: 'All 35 O/L Lessons', sub: 'Filter by subject & grade', to: '/lessons', icon: BookOpen },
                        { label: 'Biology – ජීව විද්‍යාව', sub: '10 units & diagrams', to: '/explore-science/biology', icon: Dna },
                        { label: 'Chemistry – රසායන විද්‍යාව', sub: '9 units & MCQ quiz', to: '/explore-science/chemistry', icon: FlaskConical },
                        { label: 'Physics – භෞතික විද්‍යාව', sub: '16 units & formulas', to: '/explore-science/physics', icon: Atom },
                      ].map(({ label, sub, to, icon: Icon }) => (
                        <button
                          key={to}
                          type="button"
                          onClick={() => {
                            onClose();
                            navigate(to);
                          }}
                          className="flex items-center gap-3 p-3 rounded-xl border border-[#DDF2FF] bg-white hover:bg-[#F0F9FF] text-left transition-colors"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#F0F9FF] text-[#2196D2] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#183153] truncate font-sinhala">{label}</p>
                            <p className="text-xs text-[#64748B] truncate">{sub}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-bold text-[#183153]">
                    No results found for “{query}”
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Try searching for a lesson name, Sinhala term, subject (Biology, Chemistry, Physics), or resource (Timetable, PDF Tutes).
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#64748B] px-1 tabular-nums">
                    {results.length} result{results.length === 1 ? '' : 's'} found
                  </p>
                  <ul role="listbox" aria-label="Search results" className="space-y-1.5">
                    {results.map((item, idx) => {
                      const Icon = getResultIcon(item);
                      const isSelected = idx === activeIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => selectItem(item)}
                            className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors border ${
                              isSelected
                                ? 'bg-[#F0F9FF] border-[#2196D2]/40'
                                : 'bg-white border-transparent hover:bg-[#F0F9FF]/70'
                            }`}
                          >
                            <div className="w-9 h-9 rounded-lg bg-[#F0F9FF] border border-[#DDF2FF] text-[#2196D2] flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-semibold text-[#2196D2] tabular-nums">
                                {item.badgeText || item.categoryLabel}
                              </p>
                              <p className="text-sm font-bold text-[#183153] truncate">
                                {item.title}
                                {item.subtitle ? (
                                  <span className="font-sinhala font-medium text-[#64748B] ml-1.5">
                                    — {item.subtitle}
                                  </span>
                                ) : null}
                              </p>
                              <p className="text-xs text-[#64748B] line-clamp-1 font-sinhala mt-0.5">
                                {item.description}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#2196D2] shrink-0 self-center" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-[#DDF2FF] bg-[#F0F9FF]/40 flex items-center justify-between text-[11px] text-[#64748B]">
              <span>Use ↑ ↓ arrows and Enter to open a result</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
