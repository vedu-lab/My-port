import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#skills' },
  { label: 'Repos', href: '#repos' },
  { label: 'Focus', href: '#focus' },
  { label: 'Process', href: '#process' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0A0A0A]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm font-medium text-[#F5F5F5]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111111] font-mono text-xs font-semibold text-[#B4FF39] transition-colors group-hover:border-[#B4FF39]/40">
            &lt;/&gt;
          </span>
          <span className="tracking-tight">{PROFILE.handle}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3.5 py-1.5 font-mono text-xs text-[#D4D4D4] transition-colors hover:border-white/25 hover:text-white"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B4FF39] px-4 py-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#C5FF66]"
          >
            Connect
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111111] text-[#F5F5F5] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/[0.07] bg-[#0D0D0D] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-[#D4D4D4] transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex gap-2 border-t border-white/[0.07] pt-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-full border border-white/10 bg-[#141414] py-2 text-center font-mono text-xs text-white"
                >
                  GitHub ↗
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-[#B4FF39] py-2 text-center text-xs font-semibold text-[#0A0A0A]"
                >
                  Connect
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
