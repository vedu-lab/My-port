import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RepoItem } from '../types/portfolio';

interface SkillsSectionProps {
  repos: RepoItem[];
  followers: number;
}

export function SkillsSection({ repos, followers }: SkillsSectionProps) {
  const originalCount = repos.filter((r) => !r.isFork && !r.isCollab).length;
  const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);
  const uniqueLanguages = new Set(
    repos.flatMap((r) => (r.primaryLanguage ? [r.primaryLanguage] : [])),
  ).size;

  const stats = [
    { value: `${repos.length}`, label: 'Tracked Repositories' },
    { value: `${originalCount}`, label: 'Original Builds' },
    { value: `${totalStars}`, label: 'GitHub Stars' },
    { value: `${uniqueLanguages || 5}+`, label: 'Core Languages' },
  ];

  return (
    <section id="skills" className="border-b border-white/[0.07] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Bio & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
              // Skills &amp; Profile
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Engineering across systems, AI, and interfaces.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              {PROFILE.aboutParagraph}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#B4FF39]/40 hover:text-[#B4FF39]"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B4FF39] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#C5FF66]"
                >
                  My Resume
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <span className="font-mono text-xs text-[#666666]">
                {followers} GitHub {followers === 1 ? 'follower' : 'followers'}
              </span>
            </div>
          </motion.div>

          {/* Right: Structured Stack Grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="grid gap-4 sm:grid-cols-3 lg:col-span-7"
          >
            {PROFILE.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5 transition-colors hover:border-white/15"
              >
                <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-[#B4FF39]">
                  {group.category}
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#D4D4D4]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#B4FF39]/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom DevSync Telemetry Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-10 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
                {stat.value}
                <span className="text-[#B4FF39]">+</span>
              </div>
              <div className="mt-1.5 font-mono text-xs text-[#737373]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
