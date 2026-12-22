"use client";

import { Fragment, useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { links } from "@/lib/site";
import { introStore } from "@/lib/intro";
import { Magnetic } from "./motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const NAME = "Aniket Rai";

export function Hero() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const ready = useSyncExternalStore(introStore.subscribe, introStore.isDone, () => false);
    const play = ready || !!reduce;

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

    const introOpacity = useTransform(p, [0, 0.32, 0.48], [1, 1, 0]);
    const introY = useTransform(p, [0, 0.48], [0, -90]);
    const introBlur = useTransform(p, [0.3, 0.48], ["blur(0px)", "blur(6px)"]);
    const shiftOpacity = useTransform(p, [0.5, 0.64, 1], [0, 1, 1]);
    const shiftY = useTransform(p, [0.5, 0.66], [60, 0]);
    const cueOpacity = useTransform(p, [0, 0.08], [1, 0]);

    const rise = (delay: number) => ({
        initial: reduce ? false : { opacity: 0, y: 24 },
        animate: play ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: 0.9, ease: EASE, delay },
    });

    return (
        <section ref={ref} aria-label="Introduction" className="relative h-[220vh]">
            <div className="sticky top-0 h-[100svh] overflow-hidden">
                {/* Shade so text reads over the portrait, and the page bleeds out of the photo */}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/55 to-transparent md:via-night/45" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night to-transparent" />

                <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-20 md:justify-center md:px-8 md:pb-0">
                    <motion.div style={reduce ? undefined : { opacity: introOpacity, y: introY, filter: introBlur }} className="max-w-2xl">
                        <motion.p {...rise(0.05)} className="mb-6 inline-flex items-center gap-2.5 text-sm text-muted">
                            <span aria-hidden className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            Open to new roles
                        </motion.p>

                        {/* Name and role share the h1: the page is about both */}
                        <h1 aria-label={`${NAME}, AI Security Engineer`}>
                        <span className="block font-wide text-[clamp(3.2rem,10vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-ink">
                            {NAME.split(" ").map((word, wi, all) => {
                                const offset = all.slice(0, wi).join(" ").length + (wi ? 1 : 0);
                                return (
                                    <Fragment key={wi}>
                                    {wi > 0 && " "}
                                    <span aria-hidden className="inline-block whitespace-nowrap">
                                        {word.split("").map((ch, i) => (
                                            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]">
                                                <motion.span
                                                    className="inline-block"
                                                    initial={reduce ? false : { y: "110%", rotate: 8 }}
                                                    animate={play ? { y: "0%", rotate: 0 } : undefined}
                                                    transition={{ duration: 1, ease: EASE, delay: 0.1 + (offset + i) * 0.045 }}
                                                >
                                                    {ch}
                                                </motion.span>
                                            </span>
                                        ))}
                                    </span>
                                    </Fragment>
                                );
                            })}
                        </span>
                        <motion.span {...rise(0.55)} aria-hidden className="font-semiwide mt-4 block text-[clamp(1.35rem,3vw,2rem)] font-medium text-signal">
                            AI Security Engineer
                        </motion.span>
                        </h1>
                        <motion.p {...rise(0.68)} className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
                            I build AI agents that triage security alerts, and the guardrails that keep analysts in control.
                        </motion.p>
                        <motion.div {...rise(0.8)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <Magnetic>
                                <a
                                    href={links.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative inline-flex overflow-hidden rounded-full bg-ember px-6 py-3 font-medium text-night"
                                >
                                    <span className="relative z-10">Download resume</span>
                                    <span
                                        aria-hidden
                                        className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                                    />
                                </a>
                            </Magnetic>
                            <Magnetic strength={0.2}>
                                <a href="#contact" className="link-draw font-medium text-ink">
                                    Get in touch
                                </a>
                            </Magnetic>
                        </motion.div>
                    </motion.div>

                    <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-6xl items-end px-5 pb-20 md:items-center md:px-8 md:pb-0">
                        <motion.div style={reduce ? undefined : { opacity: shiftOpacity, y: shiftY }} className="max-w-3xl">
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

                {/* scroll cue */}
                <motion.div
                    aria-hidden
                    style={{ opacity: cueOpacity }}
                    className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex"
                >
                    <motion.span {...rise(1.1)}>Scroll</motion.span>
                    <span className="relative block h-10 w-px overflow-hidden bg-line">
                        <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-ink" />
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
