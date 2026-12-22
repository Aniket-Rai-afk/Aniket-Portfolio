"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Plus } from "lucide-react";
import { jobs } from "@/lib/site";
import { DrawLine, RevealText } from "./motion";

export function Experience() {
    const [open, setOpen] = useState<Set<string>>(() => new Set(["AI Security Engineer"]));

    const toggle = (title: string) =>
        setOpen((prev) => {
            const next = new Set(prev);
            if (next.has(title)) next.delete(title);
            else next.add(title);
            return next;
        });

    return (
        <MotionConfig reducedMotion="user">
            <section id="experience" className="scroll-mt-20">
                <DrawLine />
                <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <RevealText className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Experience</RevealText>
                        <button
                            type="button"
                            onClick={() =>
                                setOpen((prev) => (prev.size > 0 ? new Set() : new Set(jobs.flatMap((j) => j.roles.map((r) => r.title)))))
                            }
                            className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
                        >
                            {open.size > 0 ? "Collapse all" : "Expand all"}
                        </button>
                    </div>

                    <div className="mt-12 border-t border-line">
                        {jobs.map((job, ji) => (
                            <motion.article
                                key={job.company}
                                className="border-b border-line"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: ji * 0.06 }}
                            >
                                {job.roles.map((role, i) => {
                                    const isOpen = open.has(role.title);
                                    const id = `role-${role.title.replace(/\W+/g, "-").toLowerCase()}`;
                                    const accent = role.current ? "text-signal" : job.roles.length > 1 ? "text-ember" : "text-ink";
                                    return (
                                        <div key={role.title}>
                                            {i > 0 && (
                                                <p className="flex items-center gap-3 pb-1 pl-0 text-sm text-muted md:pl-[13.5rem]">
                                                    <span aria-hidden className="h-px w-8 bg-gradient-to-r from-signal to-ember" />
                                                    Moved into AI security, October 2026
                                                </p>
                                            )}
                                            <h3>
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    aria-controls={id}
                                                    onClick={() => toggle(role.title)}
                                                    className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-7 text-left md:grid-cols-[12rem_minmax(0,1fr)_auto]"
                                                >
                                                    <span className="font-mono text-sm text-muted md:pt-1.5">{role.dates}</span>
                                                    <span className="col-start-1 row-start-2 md:col-start-2 md:row-start-1">
                                                        <span className={`block text-xl font-semibold md:text-2xl ${accent}`}>{role.title}</span>
                                                        <span className="mt-1 block text-ink/85">{job.company}</span>
                                                        <span className="mt-2 block max-w-[60ch] leading-relaxed text-muted">{role.summary}</span>
                                                    </span>
                                                    <motion.span
                                                        aria-hidden
                                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="col-start-2 row-span-2 row-start-1 mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink md:col-start-3"
                                                    >
                                                        <Plus size={16} />
                                                    </motion.span>
                                                </button>
                                            </h3>
                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        id={id}
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                                                        className="overflow-hidden"
                                                    >
                                                        <ul className="space-y-3 pb-8 md:pl-[13.5rem]">
                                                            {role.points.map((pt) => (
                                                                <li key={pt} className="relative max-w-[68ch] pl-5 leading-relaxed text-ink/80">
                                                                    <span aria-hidden className={`absolute left-0 top-[0.7em] h-1 w-2 rounded-full ${role.current ? "bg-signal" : "bg-ember"}`} />
                                                                    {pt}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
