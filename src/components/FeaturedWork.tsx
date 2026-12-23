import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { LANGUAGE_COLORS } from '../data/reposSnapshot';
import { RepoItem } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface FeaturedWorkProps {
  repos: RepoItem[];
  onSelectRepo: (repo: RepoItem) => void;
}

export function FeaturedWork({ repos, onSelectRepo }: FeaturedWorkProps) {
  const featured = repos.filter((r) => r.featured);

  return (
    <section id="work" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
              // Explore Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Selected Projects
            </h2>
          </div>
          <div className="font-mono text-sm text-[#737373]">
            &lt;<span className="text-[#B4FF39]">/</span>&gt; {featured.length} featured builds
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {featured.map((repo, idx) => {
            // Top 2 cards span 3 cols (wide), next 3 span 2 cols
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const topLangs = repo.languages.slice(0, 3);

            return (
              <motion.article
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onSelectRepo(repo)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B4FF39]/40 hover:bg-[#141414] ${spanClass}`}
              >
                <div>
                  <ProjectVisual theme={repo.visualTheme} />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#B4FF39]/25 bg-[#B4FF39]/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#B4FF39]">
                      {repo.badge || (repo.isCollab ? 'Collaboration' : 'Original')}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#737373]">
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-[#B4FF39]">
                          <Star className="h-3 w-3 fill-[#B4FF39]" />
                          {repo.stars}
                        </span>
                      )}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B4FF39]" />
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F5F5] group-hover:text-white">
                    {repo.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9A9A9A]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {topLangs.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-[#D4D4D4]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || '#B4FF39' }}
                        />
                        {lang.name}
                      </span>
                    ))}
                  </div>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-[11px] text-[#737373] transition-colors hover:text-[#B4FF39]"
                  >
                    Code ↗
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
