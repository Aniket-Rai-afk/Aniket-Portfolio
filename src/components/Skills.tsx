"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from "framer-motion";
import { Avatar, type Mood } from "./Avatar";
import { certifications, skillEvidence, type SkillCat } from "@/lib/site";
import { DrawLine, RevealText } from "./motion";

// Pyramid, top row first. The avatar stands on the single top crate.
const ROWS = [
    ["AI guardrails"],
    ["LLM evaluation", "Self-hosted LLMs", "Python and FastAPI"],
    ["Wazuh", "Detection engineering", "Incident response", "Threat intelligence"],
    ["Network segmentation", "AWS and IAM", "Machine learning", "Web app testing", "Bash and Linux"],
];

const CAT_COLOR: Record<SkillCat, string> = { ai: "#5b8cff", secops: "#ff7a3d", infra: "#9aa7c2" };
const CAT_NAME: Record<SkillCat, string> = { ai: "AI", secops: "Security operations", infra: "Infrastructure" };

const GREETINGS = ["Hi! I'm Aniket.", "Hey there!", "Oh, hello!", "Welcome in."];
const LINES = [
    "Tap a crate. Every one has receipts.",
    "I built the stack these crates came off.",
    "My agents label alerts. I make the calls.",
    "The roadmap's free, by the way.",
    "Hiring for AI security? Scroll down.",
];

// Deterministic jitter so server and client render the same.
const jitter = (i: number) => ((i * 9301 + 49297) % 233280) / 233280;

export function Skills() {
    const stage = useRef<HTMLDivElement>(null);
    const inView = useInView(stage, { once: true, amount: 0.35 });
    const reduce = useReducedMotion();
    const started = inView || !!reduce;

    const [selected, setSelected] = useState("AI guardrails");
    const [landed, setLanded] = useState(false);
    const [mood, setMood] = useState<Mood>("idle");
    const [say, setSay] = useState<string | null>(null);
    const lineIdx = useRef(0);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const current = skillEvidence.find((s) => s.skill === selected) ?? skillEvidence[0];
    const bySkill = Object.fromEntries(skillEvidence.map((s) => [s.skill, s]));
    const crateCount = ROWS.flat().length;
    const avatarDelay = reduce ? 0 : 0.35 + crateCount * 0.09 + 0.45;

    const speak = (m: Mood, text: string, ms = 2400) => {
        if (timer.current) clearTimeout(timer.current);
        setMood(m);
        setSay(text);
        timer.current = setTimeout(() => {
            setMood("idle");
            setSay(null);
        }, ms);
    };
    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    const onLand = () => {
        if (landed) return;
        setLanded(true);
        speak("wave", "Hi! I'm Aniket. Tap a crate.", 3000);
    };

    let order = 0;
    // Bottom row falls first.
    const fallOrder = new Map<string, number>();
    [...ROWS].reverse().forEach((row) => row.forEach((s) => fallOrder.set(s, order++)));

    return (
        <MotionConfig reducedMotion="user">
            <section id="skills" className="scroll-mt-20 overflow-hidden">
                <DrawLine />
                <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                    <RevealText className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Tech stack, with receipts</RevealText>
                    <p className="mt-4 max-w-xl text-lg text-muted">Every crate is something I&apos;ve used on real work. Tap one to see where.</p>

                    <div className="mt-14 grid items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                        {/* Stage: crates and avatar */}
                        <div ref={stage} className="relative pt-40">
                            <div className="flex flex-col items-center gap-[5px]">
                                {/* avatar on top crate */}
                                <motion.div
                                    className="relative z-10 -mb-[0.4rem] h-[clamp(6.5rem,24vw,11.5rem)] aspect-[140/220] cursor-pointer"
                                    initial={reduce ? false : { y: -900, opacity: 0 }}
                                    animate={started ? { y: 0, opacity: 1 } : { y: -900, opacity: 0 }}
                                    transition={{
                                        y: { type: "spring", stiffness: 220, damping: 11, mass: 1.2, delay: avatarDelay },
                                        opacity: { duration: 0.01, delay: avatarDelay },
                                    }}
                                    onAnimationComplete={() => started && onLand()}
                                    onHoverStart={() => landed && mood === "idle" && speak("wave", GREETINGS[Math.floor(Math.random() * GREETINGS.length)])}
                                    onClick={() => {
                                        speak("happy", LINES[lineIdx.current % LINES.length], 2800);
                                        lineIdx.current += 1;
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label="Cartoon Aniket. Activate to hear what he says."
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            speak("happy", LINES[lineIdx.current++ % LINES.length], 2800);
                                        }
                                    }}
                                >
                                    <Avatar mood={mood} say={say} className="h-full w-full" />
                                </motion.div>

                                {ROWS.map((row, r) => (
                                    <div key={r} className="flex justify-center gap-[5px]">
                                        {row.map((name) => {
                                            const s = bySkill[name];
                                            const i = fallOrder.get(name) ?? 0;
                                            const on = name === selected;
                                            const color = CAT_COLOR[s.cat];
                                            const tilt = (jitter(i + 1) - 0.5) * 28;
                                            return (
                                                <motion.button
                                                    key={name}
                                                    type="button"
                                                    aria-pressed={on}
                                                    aria-label={`${s.skill}. Show where I've used it.`}
                                                    onClick={() => setSelected(name)}
                                                    initial={reduce ? false : { y: -700 - jitter(i) * 300, rotate: tilt, opacity: 0 }}
                                                    animate={started ? { y: 0, rotate: 0, opacity: 1 } : undefined}
                                                    whileHover={landed ? { y: -6, transition: { type: "spring", stiffness: 400, damping: 15 } } : undefined}
                                                    whileTap={{ scale: 0.95 }}
                                                    transition={{
                                                        y: { type: "spring", stiffness: 300, damping: 12, mass: 1.1, delay: 0.35 + i * 0.09 },
                                                        rotate: { type: "spring", stiffness: 200, damping: 10, delay: 0.35 + i * 0.09 },
                                                        opacity: { duration: 0.01, delay: 0.35 + i * 0.09 },
                                                    }}
                                                    style={{
                                                        borderColor: on ? color : `${color}99`,
                                                        background: on ? color : "linear-gradient(180deg, #1d2a47 0%, #141e34 100%)",
                                                        color: on ? "#0b1222" : "#e8ebf2",
                                                    }}
                                                    className="relative flex aspect-[1/0.74] w-[clamp(3.9rem,15.5vw,8.25rem)] items-center justify-center rounded-[5px] border-2 px-1.5 text-center shadow-[0_6px_0_#070c18]"
                                                >
                                                    {/* crate frame, brace and nails */}
                                                    <span aria-hidden className="absolute inset-[4px] rounded-[2px] border opacity-40" style={{ borderColor: on ? "#0b1222" : color }} />
                                                    <svg aria-hidden className="absolute inset-[4px] h-[calc(100%-8px)] w-[calc(100%-8px)] opacity-[0.13]" preserveAspectRatio="none" viewBox="0 0 100 100">
                                                        <path d="M0 100 L100 0" stroke={on ? "#0b1222" : color} strokeWidth="9" />
                                                    </svg>
                                                    {[["left-[7px]", "top-[7px]"], ["right-[7px]", "top-[7px]"], ["left-[7px]", "bottom-[7px]"], ["right-[7px]", "bottom-[7px]"]].map(([x, y]) => (
                                                        <span key={x + y} aria-hidden className={`absolute ${x} ${y} h-[3px] w-[3px] rounded-full`} style={{ background: on ? "#0b1222" : color, opacity: 0.6 }} />
                                                    ))}
                                                    <span className="relative hyphens-auto break-words text-[clamp(0.56rem,2.05vw,0.95rem)] font-semibold leading-tight" lang="en">{s.short}</span>
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                            {/* ground */}
                            <div aria-hidden className="mx-auto mt-[6px] h-[2px] w-full max-w-[44rem] bg-gradient-to-r from-transparent via-line to-transparent" />
                            <div aria-hidden className="mx-auto h-10 w-3/4 bg-[radial-gradient(ellipse_at_top,rgba(91,140,255,0.12),transparent_70%)]" />

                            <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-muted">
                                {(Object.keys(CAT_COLOR) as SkillCat[]).map((c) => (
                                    <li key={c} className="flex items-center gap-2">
                                        <span aria-hidden className="h-2.5 w-2.5 rounded-sm" style={{ background: CAT_COLOR[c] }} />
                                        {CAT_NAME[c]}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Receipts */}
                        <div className="rounded-xl border border-line bg-panel p-6 md:p-8 lg:mb-24" aria-live="polite">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current.skill}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <p className="text-sm" style={{ color: CAT_COLOR[current.cat] }}>
                                        {CAT_NAME[current.cat]}
                                    </p>
                                    <h3 className="font-semiwide mt-1 text-2xl font-semibold text-ink">{current.skill}</h3>
                                    <ul className="mt-6 space-y-5">
                                        {current.uses.map((u) => (
                                            <li key={u.what}>
                                                <p className="text-sm text-muted">{u.where}</p>
                                                <p className="mt-1 leading-relaxed text-ink/90">{u.what}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
                        Also comfortable with Model Context Protocol (MCP) connectors, structured JSON outputs, OpenSearch, Kafka, Docker, Tailscale, QRadar, Nessus, Metasploit and ISO 27001 reporting.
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
