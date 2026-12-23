import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function FocusAndProcess() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <>
      {/* DevSync Signature Accordion */}
      <section id="focus" className="border-b border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
                // Focus Areas
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
                What I Build
              </h2>
            </div>
            <div className="font-mono text-sm text-[#737373]">
              &lt;<span className="text-[#B4FF39]">/</span>&gt; End-to-end engineering
            </div>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PROFILE.capabilities.map((cap) => {
              const isOpen = openIndex === cap.index;
              return (
                <div key={cap.index} className="py-2">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? '' : cap.index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#B4FF39]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs text-[#B4FF39]">({cap.index})</span>
                      <span className="font-display text-xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                        {cap.title}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#B4FF39] bg-[#B4FF39] text-[#0A0A0A]'
                          : 'border-white/15 bg-[#121212] text-[#D4D4D4]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-9 pr-4 sm:pl-[4.5rem]">
                          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                            {cap.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {cap.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/[0.08] bg-[#141414] px-2.5 py-1 font-mono text-[11px] text-[#C4C4C4]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DevSync 3-Step Process */}
      <section id="process" className="border-b border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B4FF39]">
              // Process
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              My Development Workflow
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {PROFILE.processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/[0.08] bg-[#111111] p-6 transition-colors hover:border-[#B4FF39]/30"
              >
                <div className="font-mono text-3xl font-semibold text-[#B4FF39]">
                  {step.number}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9A]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
