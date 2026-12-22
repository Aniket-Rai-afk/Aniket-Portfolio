"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollyCanvas } from "./ScrollyCanvas";
import { links } from "@/lib/site";

export function Hero() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

    const introOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 1, 0]);
    const introY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
    const shiftOpacity = useTransform(scrollYProgress, [0.5, 0.65, 1], [0, 1, 1]);
    const shiftY = useTransform(scrollYProgress, [0.5, 0.65], [40, 0]);

    return (
        <section ref={ref} aria-label="Introduction" className="relative h-[220vh]">
            <div className="sticky top-0 h-[100svh] overflow-hidden">
                <ScrollyCanvas progress={scrollYProgress} />
                {/* Shade so text reads over the portrait, and the page bleeds out of the photo */}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/55 to-transparent md:via-night/45" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night to-transparent" />

                <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-16 md:justify-center md:px-8 md:pb-0">
                    <motion.div style={{ opacity: introOpacity, y: introY }} className="max-w-2xl">
                        <p className="mb-6 inline-flex items-center gap-2 text-sm text-muted">
                            <span className="relative flex h-2 w-2" aria-hidden>
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            Open to new roles
                        </p>
                        <h1 className="font-wide text-[clamp(3.2rem,10vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-ink">
                            Aniket Rai
                        </h1>
                        <p className="font-semiwide mt-4 text-[clamp(1.35rem,3vw,2rem)] font-medium text-signal">
                            AI Security Engineer
                        </p>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
                            I build AI agents that triage security alerts, and the guardrails that keep analysts in control.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <a
                                href={links.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-ember px-6 py-3 font-medium text-night transition-transform hover:-translate-y-0.5"
                            >
                                Download resume
                            </a>
                            <a href="#contact" className="font-medium text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-ink">
                                Get in touch
                            </a>
                        </div>
                    </motion.div>

                    <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-6xl items-end px-5 pb-16 md:items-center md:px-8 md:pb-0">
                    <motion.div style={{ opacity: shiftOpacity, y: shiftY }} className="max-w-3xl">
                        <p className="font-semiwide text-[clamp(1.9rem,4.6vw,3.6rem)] font-bold leading-[1.05] text-ink">
                            <span className="text-ember">Cybersecurity engineer</span>, then{" "}
                            <span className="text-signal">AI security engineer</span>.
                        </p>
                        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">
                            Same job both times: find what&apos;s wrong before an attacker does. Now some of the analysts are models, and they need guarding too.
                        </p>
                    </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
