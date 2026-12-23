import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, GitBranch, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SyncStatus } from '../hooks/useGitHubRepos';
import { RepoItem } from '../types/portfolio';

interface HeroProps {
  repos: RepoItem[];
  status: SyncStatus;
  onRefresh: () => void;
  onSelectRepo: (repo: RepoItem) => void;
}

export function Hero({ repos, status, onRefresh, onSelectRepo }: HeroProps) {
  const originalCount = repos.filter((r) => !r.isFork && !r.isCollab).length;
  const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);
  const topThree = repos.filter((r) => r.featured).slice(0, 3);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      <div className="devsync-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="devsync-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: DevSync Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#B4FF39]/25 bg-[#B4FF39]/[0.08] px-3 py-1 font-mono text-xs text-[#B4FF39]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B4FF39]" />
                {PROFILE.availabilityLabel}
              </span>
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3 py-1 font-mono text-[11px] text-[#A3A3A3] transition-colors hover:border-white/25 hover:text-[#F5F5F5]"
                title="Re-sync repositories from GitHub"
              >
                <RefreshCw className={`h-3 w-3 ${status === 'loading' ? 'animate-spin' : ''}`} />
                {status === 'live'
                  ? 'Live GitHub Sync'
                  : status === 'loading'
                    ? 'Syncing...'
                    : 'Snapshot Mode'}
              </button>
            </div>

            <p className="mb-2 font-mono text-sm text-[#A3A3A3] sm:text-base">
              <span className="text-[#B4FF39]">//</span> {PROFILE.roleEyebrow}
            </p>

            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl">
              {PROFILE.name}
              <span className="text-[#B4FF39]">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              {PROFILE.shortBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#B4FF39] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-transform hover:-translate-y-0.5 hover:bg-[#C5FF66]"
              >
                Explore Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#repos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/30 hover:bg-[#171717]"
              >
                All {repos.length} Repositories
              </a>
            </div>

            {/* DevSync Social / Slash Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#A3A3A3]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
              >
                <span className="text-[#B4FF39]">/</span> GitHub ({PROFILE.handle})
              </a>
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
                >
                  <span className="text-[#B4FF39]">/</span> LinkedIn
                </a>
              )}
              {PROFILE.twitterUrl && (
                <a
                  href={PROFILE.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
                >
                  <span className="text-[#B4FF39]">/</span> Twitter (X)
                </a>
              )}
              {PROFILE.email && (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
                >
                  <span className="text-[#B4FF39]">/</span> {PROFILE.email}
                </a>
              )}
              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
                >
                  <span className="text-[#B4FF39]">/</span> Resume (PDF)
                </a>
              )}
              <a
                href="#skills"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#B4FF39]"
              >
                <span className="text-[#B4FF39]">/</span> {PROFILE.location}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean DevSync Identity & Synced Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-[#111111]/90 p-5 shadow-2xl shadow-black/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 border-b border-white/[0.08] pb-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-[#B4FF39]/30 bg-[#171717]">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} GitHub avatar`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="truncate font-display text-lg font-semibold text-[#F5F5F5]">
                      {PROFILE.handle}
                    </h2>
                    <span className="rounded-md bg-[#B4FF39]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#B4FF39]">
                      Synced
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[#737373]">
                    github.com/{PROFILE.handle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-b border-white/[0.08] py-4">
                <div className="rounded-lg bg-white/[0.03] p-2.5 text-center">
                  <div className="font-display text-xl font-bold text-[#F5F5F5]">
                    {repos.length}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                    Repos
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5 text-center">
                  <div className="font-display text-xl font-bold text-[#B4FF39]">
                    {originalCount}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                    Original
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5 text-center">
                  <div className="font-display text-xl font-bold text-[#F5F5F5]">
                    {totalStars}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                    Stars
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  <span>Pinned Builds</span>
                  <span className="text-[#B4FF39]">&lt;/&gt;</span>
                </div>
                <div className="space-y-2">
                  {topThree.map((repo) => (
                    <button
                      key={repo.id}
                      type="button"
                      onClick={() => onSelectRepo(repo)}
                      className="group flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-[#161616]/80 px-3.5 py-2.5 text-left transition-all hover:border-[#B4FF39]/35 hover:bg-[#1B1B1B]"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <GitBranch className="h-3.5 w-3.5 shrink-0 text-[#B4FF39]" />
                          <span className="truncate font-mono text-xs font-medium text-[#F5F5F5]">
                            {repo.name}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-[#8A8A8A]">
                          {repo.tagline || repo.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#737373]">
                        {repo.stars > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-[#B4FF39]">
                            <Star className="h-3 w-3 fill-[#B4FF39]" />
                            {repo.stars}
                          </span>
                        )}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B4FF39]" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
