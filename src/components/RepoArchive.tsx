import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitFork, RefreshCw, Search, Star } from 'lucide-react';
import { LANGUAGE_COLORS } from '../data/reposSnapshot';
import { SyncStatus } from '../hooks/useGitHubRepos';
import { RepoItem } from '../types/portfolio';

type CategoryTab = 'all' | 'original' | 'collab' | 'forks';
type SortMode = 'pushed' | 'stars' | 'name';

interface RepoArchiveProps {
  repos: RepoItem[];
  status: SyncStatus;
  lastSynced: Date | null;
  onRefresh: () => void;
  onSelectRepo: (repo: RepoItem) => void;
}

export function RepoArchive({
  repos,
  status,
  lastSynced,
  onRefresh,
  onSelectRepo,
}: RepoArchiveProps) {
  const [tab, setTab] = useState<CategoryTab>('all');
  const [language, setLanguage] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortMode>('pushed');

  const counts = useMemo(
    () => ({
      all: repos.length,
      original: repos.filter((r) => !r.isFork && !r.isCollab).length,
      collab: repos.filter((r) => r.isCollab).length,
      forks: repos.filter((r) => r.isFork).length,
    }),
    [repos],
  );

  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.primaryLanguage) set.add(r.primaryLanguage);
    });
    return ['All', ...Array.from(set).sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((r) => {
        if (tab === 'original' && (r.isFork || r.isCollab)) return false;
        if (tab === 'collab' && !r.isCollab) return false;
        if (tab === 'forks' && !r.isFork) return false;
        if (language !== 'All' && r.primaryLanguage !== language) return false;
        if (q) {
          const hay = `${r.name} ${r.fullName} ${r.description} ${r.primaryLanguage || ''} ${r.topics.join(' ')}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === 'stars') return b.stars - a.stars || a.name.localeCompare(b.name);
        if (sort === 'name') return a.name.localeCompare(b.name);
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      });
  }, [repos, tab, language, query, sort]);

  const tabs: { id: CategoryTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Repos', count: counts.all },
    { id: 'original', label: 'Original', count: counts.original },
    { id: 'collab', label: 'Collaborations', count: counts.collab },
    { id: 'forks', label: 'Forks', count: counts.forks },
  ];

  return (
    <section id="repos" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
              // Synced Repositories
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Complete GitHub Archive
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-[#737373]">
            <span>
              {status === 'live' && lastSynced
                ? `Synced ${lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                : status === 'loading'
                  ? 'Syncing GitHub...'
                  : 'Using baked-in snapshot'}
            </span>
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3 py-1.5 text-[#D4D4D4] transition-colors hover:border-[#B4FF39]/40 hover:text-[#B4FF39]"
            >
              <RefreshCw className={`h-3 w-3 ${status === 'loading' ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-6 space-y-4 rounded-2xl border border-white/[0.08] bg-[#101010] p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    tab === t.id
                      ? 'bg-[#B4FF39] font-semibold text-[#0A0A0A]'
                      : 'border border-white/10 bg-[#161616] text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {t.label}{' '}
                  <span className={tab === t.id ? 'text-[#0A0A0A]/70' : 'text-[#666666]'}>
                    ({t.count})
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#666666]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search repos..."
                  className="w-full rounded-full border border-white/10 bg-[#161616] py-1.5 pl-9 pr-3 text-xs text-[#F5F5F5] placeholder-[#666666] outline-none transition-colors focus:border-[#B4FF39]/40"
                />
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                aria-label="Sort repositories"
                className="rounded-full border border-white/10 bg-[#161616] px-3 py-1.5 font-mono text-xs text-[#D4D4D4] outline-none focus:border-[#B4FF39]/40"
              >
                <option value="pushed">Recent</option>
                <option value="stars">Stars</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {/* Language Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
            {availableLanguages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  language === lang
                    ? 'border border-[#B4FF39]/40 bg-[#B4FF39]/10 text-[#B4FF39]'
                    : 'border border-white/[0.06] bg-white/[0.02] text-[#8A8A8A] hover:text-[#D4D4D4]'
                }`}
              >
                {lang !== 'All' && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: LANGUAGE_COLORS[lang] || '#B4FF39' }}
                  />
                )}
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Repository Rows */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#111111] p-12 text-center font-mono text-sm text-[#737373]">
            No repositories match your filters.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
                onClick={() => onSelectRepo(repo)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-white/[0.07] bg-[#111111] p-4 transition-all hover:border-[#B4FF39]/35 hover:bg-[#151515]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-mono text-sm font-semibold text-[#F5F5F5] group-hover:text-[#B4FF39]">
                          {repo.isCollab ? repo.fullName : repo.name}
                        </span>
                        {repo.isFork && (
                          <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8A8A]">
                            <GitFork className="h-2.5 w-2.5" />
                            Fork
                          </span>
                        )}
                        {repo.isCollab && (
                          <span className="rounded border border-sky-400/25 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                            Collab
                          </span>
                        )}
                        {repo.isEmpty && (
                          <span className="rounded border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                            Empty
                          </span>
                        )}
                      </div>
                    </div>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 text-[#666666] transition-colors hover:text-[#B4FF39]"
                      aria-label={`Open ${repo.name} on GitHub`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9A9A9A]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#737373]">
                  <div className="flex items-center gap-3">
                    {repo.primaryLanguage ? (
                      <span className="inline-flex items-center gap-1.5 text-[#C4C4C4]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: LANGUAGE_COLORS[repo.primaryLanguage] || '#B4FF39',
                          }}
                        />
                        {repo.primaryLanguage}
                      </span>
                    ) : (
                      <span>No language</span>
                    )}
                    {repo.stars > 0 && (
                      <span className="inline-flex items-center gap-1 text-[#B4FF39]">
                        <Star className="h-3 w-3 fill-[#B4FF39]" />
                        {repo.stars}
                      </span>
                    )}
                  </div>
                  <span>
                    Updated{' '}
                    {new Date(repo.pushedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
