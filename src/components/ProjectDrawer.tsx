import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, GitFork, Star, X } from 'lucide-react';
import { LANGUAGE_COLORS } from '../data/reposSnapshot';
import { RepoItem } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  repo: RepoItem | null;
  onClose: () => void;
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function ProjectDrawer({ repo, onClose }: ProjectDrawerProps) {
  const [readmeSnippet, setReadmeSnippet] = useState<string | null>(null);
  const [loadingReadme, setLoadingReadme] = useState(false);

  useEffect(() => {
    if (!repo) {
      setReadmeSnippet(null);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    let cancelled = false;
    setLoadingReadme(true);
    setReadmeSnippet(null);

    fetch(`https://api.github.com/repos/${repo.fullName}/readme`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { content?: string } | null) => {
        if (cancelled || !data?.content) return;
        const binary = atob(data.content.replace(/\n/g, ''));
        const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
        const decoded = new TextDecoder().decode(bytes);
        // Strip markdown badges/HTML comments lightly for clean preview
        const cleaned = decoded
          .split('\n')
          .filter((line) => !line.trim().startsWith('[![') && !line.trim().startsWith('<p'))
          .slice(0, 18)
          .join('\n')
          .trim();
        if (cleaned) setReadmeSnippet(cleaned);
      })
      .catch(() => {
        // Silent fallback — highlights & description are already shown
      })
      .finally(() => {
        if (!cancelled) setLoadingReadme(false);
      });

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [repo, onClose]);

  const totalBytes = repo?.languages.reduce((s, l) => s + l.bytes, 0) || 0;

  return (
    <AnimatePresence>
      {repo && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#0D0D0D] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0D0D0D]/90 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-xs text-[#A3A3A3]">
                <span className="text-[#B4FF39]">//</span>
                <span className="truncate">{repo.fullName}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#141414] text-[#D4D4D4] transition-colors hover:border-white/25 hover:text-white"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-6">
              {repo.visualTheme && <ProjectVisual theme={repo.visualTheme} />}

              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  {repo.badge && (
                    <span className="rounded-full border border-[#B4FF39]/30 bg-[#B4FF39]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#B4FF39]">
                      {repo.badge}
                    </span>
                  )}
                  {repo.isFork && (
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#A3A3A3]">
                      Fork
                    </span>
                  )}
                  {repo.isCollab && (
                    <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                      Collaboration
                    </span>
                  )}
                </div>

                <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5]">
                  {repo.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{repo.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B4FF39] px-5 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#C5FF66]"
                >
                  Open on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {repo.homepageUrl && (
                  <a
                    href={repo.homepageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151515] px-5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/30"
                  >
                    Live Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-white/[0.08] bg-[#121212] p-4 font-mono text-xs">
                <div>
                  <div className="text-[10px] uppercase text-[#737373]">Stars</div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[#F5F5F5]">
                    <Star className="h-3.5 w-3.5 text-[#B4FF39]" />
                    {repo.stars}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-[#737373]">Forks</div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[#F5F5F5]">
                    <GitFork className="h-3.5 w-3.5 text-[#A3A3A3]" />
                    {repo.forks}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-[#737373]">Last Pushed</div>
                  <div className="mt-1 text-[#F5F5F5]">{formatDate(repo.pushedAt)}</div>
                </div>
              </div>

              {/* Language breakdown bar */}
              {repo.languages.length > 0 && totalBytes > 0 && (
                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                    // Language Breakdown
                  </h4>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/5">
                    {repo.languages.slice(0, 6).map((lang) => (
                      <div
                        key={lang.name}
                        style={{
                          width: `${Math.max((lang.bytes / totalBytes) * 100, 2)}%`,
                          backgroundColor: LANGUAGE_COLORS[lang.name] || '#B4FF39',
                        }}
                        title={`${lang.name}: ${((lang.bytes / totalBytes) * 100).toFixed(1)}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-[#A3A3A3]">
                    {repo.languages.slice(0, 6).map((lang) => (
                      <span key={lang.name} className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || '#B4FF39' }}
                        />
                        {lang.name}{' '}
                        <span className="text-[#666666]">
                          {((lang.bytes / totalBytes) * 100).toFixed(0)}%
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Curated Highlights */}
              {repo.highlights && repo.highlights.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                    // Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {repo.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#121212] p-3 text-xs leading-relaxed text-[#D4D4D4]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B4FF39]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Live README excerpt */}
              {(loadingReadme || readmeSnippet) && (
                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                    // Live README Excerpt
                  </h4>
                  {loadingReadme ? (
                    <div className="rounded-xl border border-white/[0.06] bg-[#121212] p-4 font-mono text-xs text-[#737373]">
                      Fetching README from GitHub...
                    </div>
                  ) : (
                    <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-[#121212] p-4 font-mono text-[11px] leading-relaxed text-[#A3A3A3]">
                      {readmeSnippet}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
