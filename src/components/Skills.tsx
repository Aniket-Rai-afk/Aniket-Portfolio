"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { certifications, skillEvidence } from "@/lib/site";

export function Skills() {
    const [selected, setSelected] = useState(skillEvidence[0].skill);
    const current = skillEvidence.find((s) => s.skill === selected) ?? skillEvidence[0];

    return (
        <MotionConfig reducedMotion="user">
            <section id="skills" className="scroll-mt-20 border-t border-line">
                <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                    <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Skills, with receipts</h2>
                    <p className="mt-4 max-w-xl text-lg text-muted">Pick one to see where I&apos;ve actually used it.</p>

                    <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
                        <div className="flex flex-wrap content-start gap-2" role="group" aria-label="Skills">
                            {skillEvidence.map((s) => {
                                const on = s.skill === selected;
                                return (
                                    <button
                                        key={s.skill}
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => setSelected(s.skill)}
                                        className={`rounded-md border px-3.5 py-2 text-[15px] transition-colors ${
                                            on ? "border-signal bg-signal text-night" : "border-line text-ink/85 hover:border-muted hover:text-ink"
                                        }`}
                                    >
                                        {s.skill}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="min-h-[14rem] rounded-xl border border-line bg-panel p-6 md:p-8" aria-live="polite">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current.skill}
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -12 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <p className="font-semiwide text-2xl font-semibold text-ink">{current.skill}</p>
                                    <ul className="mt-6 space-y-5">
                                        {current.uses.map((u) => (
                                            <li key={u.what} className="grid gap-1 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5">
                                                <span className="text-sm text-signal">{u.where}</span>
                                                <span className="leading-relaxed text-ink/85">{u.what}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
                        Also comfortable with Model Context Protocol (MCP) connectors, structured JSON outputs, OpenSearch, Tailscale, QRadar, Nessus, Metasploit and ISO 27001 reporting.
                    </p>

                    <div id="certifications" className="mt-20 scroll-mt-20">
                        <h3 className="font-semiwide text-2xl font-semibold text-ink">Certifications</h3>
                        <ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">
                            {certifications.map((c) => (
                                <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                                    <div>
                                        <p className="font-medium text-ink">
                                            {c.link ? (
                                                <a href={c.link} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-ink">
                                                    {c.name}
                                                </a>
                                            ) : (
                                                c.name
                                            )}
                                        </p>
                                        <p className="mt-0.5 text-sm text-muted">{c.issuer}</p>
                                    </div>
                                    {c.date && <span className={`shrink-0 font-mono text-sm ${c.inProgress ? "text-ember" : "text-muted"}`}>{c.date}</span>}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
