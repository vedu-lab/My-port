import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (!PROFILE.email) return;
    navigator.clipboard.writeText(PROFILE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#080808] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-white/10 bg-[#111111] p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
            // Connect
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F5F5F5] sm:text-6xl">
            Let&apos;s build something sharp<span className="text-[#B4FF39]">.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Want to collaborate on AI tooling, macOS software, or open-source builds? Check out
            my repositories on GitHub or open an issue to start a conversation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#B4FF39] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#C5FF66]"
            >
              Visit github.com/{PROFILE.handle}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161616] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#B4FF39]/40 hover:text-[#B4FF39]"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {PROFILE.email && (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161616] px-5 py-3 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-[#B4FF39]/40"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#B4FF39]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Email copied!' : PROFILE.email}
              </button>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 font-mono text-xs text-[#737373] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#B4FF39]">&lt;/&gt;</span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle})
            </span>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="#work" className="transition-colors hover:text-[#F5F5F5]">
              Work
            </a>
            <a href="#repos" className="transition-colors hover:text-[#F5F5F5]">
              Repos
            </a>
            <a href="#skills" className="transition-colors hover:text-[#F5F5F5]">
              Stack
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#B4FF39]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
