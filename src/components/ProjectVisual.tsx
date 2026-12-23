import { Activity, Cpu, ShieldCheck, Volume2, Calendar, FolderGit2 } from 'lucide-react';
import { RepoItem } from '../types/portfolio';

export function ProjectVisual({ theme }: { theme?: RepoItem['visualTheme'] }) {
  if (theme === 'terminal') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C0B] p-4 font-mono text-[11px]">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#B4FF39]/12 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#B4FF39]/80" />
          </div>
          <span className="text-[10px] text-[#737373]">zenith-sandbox // seat-belt</span>
        </div>
        <div className="space-y-1.5 text-[#A3A3A3]">
          <div>
            <span className="text-[#B4FF39]">$</span> zenith run &quot;verify auth policy&quot;
          </div>
          <div className="text-[#737373]">
            [policy] capability:fs.read <span className="text-[#B4FF39]">ALLOW</span>
          </div>
          <div className="text-[#737373]">
            [git] shadow checkpoint <span className="text-[#F5F5F5]">#c8a91e</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#B4FF39]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SHA-256 ledger verified</span>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'notch') {
    return (
      <div className="relative flex h-44 flex-col items-center justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-b from-[#141614] via-[#0F100F] to-[#0B0B0B] p-4">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[radial-gradient(ellipse_at_top,rgba(180,255,57,0.16),transparent_70%)]" />
        {/* Stylized MacBook notch island */}
        <div className="relative flex items-center gap-4 rounded-b-2xl rounded-t-md border border-white/15 bg-black px-5 py-2.5 shadow-2xl">
          <span className="h-2.5 w-2.5 rounded-full bg-[#B4FF39] shadow-[0_0_8px_#B4FF39]" />
          <div className="flex items-center gap-3 text-[#D4D4D4]">
            <Volume2 className="h-3.5 w-3.5 text-[#B4FF39]" />
            <div className="h-1 w-14 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-3/4 rounded-full bg-[#B4FF39]" />
            </div>
          </div>
          <Calendar className="h-3.5 w-3.5 text-[#737373]" />
        </div>
        <div className="grid w-full grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-2 text-center text-[#A3A3A3]">
            Audio Route
          </div>
          <div className="rounded-lg border border-[#B4FF39]/25 bg-[#B4FF39]/[0.07] px-2 py-2 text-center text-[#B4FF39]">
            21-Day Cal
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-2 text-center text-[#A3A3A3]">
            File Shelf
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'leaderboard') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C0D0C] p-4 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[10px] text-[#737373]">
          <span>FAIRPLAY // RUBRIC</span>
          <span className="text-[#B4FF39]">0–100</span>
        </div>
        <div className="space-y-2.5">
          {[
            { label: 'PR #142', pct: '92%', score: '92' },
            { label: 'PR #118', pct: '78%', score: '78' },
            { label: 'PR #094', pct: '31%', score: 'FLAG' },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-[#D4D4D4]">{row.label}</span>
                <span className={row.score === 'FLAG' ? 'text-amber-400' : 'text-[#B4FF39]'}>
                  {row.score}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className={`h-full rounded-full ${
                    row.score === 'FLAG' ? 'bg-amber-400/80' : 'bg-[#B4FF39]'
                  }`}
                  style={{ width: row.pct }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === 'aerogrid') {
    const cells = [0.2, 0.45, 0.8, 0.35, 0.6, 0.9, 0.4, 0.25, 0.7, 0.5, 0.3, 0.65, 0.55, 0.85, 0.4];
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C0C] p-4 font-mono">
        <div className="flex items-center justify-between text-[10px] text-[#737373]">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-[#B4FF39]" />
            PM2.5 GRID
          </span>
          <span className="text-[#B4FF39]">AI ESTIMATE</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {cells.map((v, i) => (
            <div
              key={i}
              className="h-7 rounded-md border border-white/[0.04]"
              style={{
                backgroundColor: `rgba(180, 255, 57, ${0.08 + v * 0.45})`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C0B] p-4 font-mono text-[11px]">
      <div className="flex items-center justify-between text-[10px] text-[#737373]">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="h-3 w-3 text-[#B4FF39]" />
          SYS REPORT
        </span>
        <FolderGit2 className="h-3.5 w-3.5 text-[#737373]" />
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2.5">
          <div className="text-[#737373]">Kernel / OS</div>
          <div className="mt-1 text-[#F5F5F5]">Processes &amp; Perms</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2.5">
          <div className="text-[#737373]">Networking</div>
          <div className="mt-1 text-[#B4FF39]">Git &amp; Terminal</div>
        </div>
      </div>
    </div>
  );
}
