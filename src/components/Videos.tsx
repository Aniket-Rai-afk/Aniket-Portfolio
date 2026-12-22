"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { episodes, links, type Episode } from "@/lib/site";
import { DrawLine, Magnetic, Reveal, RevealText } from "./motion";

const TOTAL = 47;

/* Brand marks, drawn inline so they don't depend on an icon set. */
function InstagramMark() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
    );
}
function YouTubeMark() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor">
            <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
    );
}
function FacebookMark() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor">
            <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
        </svg>
    );
}

const channels = [
    { label: "Instagram", handle: "@bytewithaniket", href: links.instagram, Icon: InstagramMark },
    { label: "YouTube", handle: "@bytewithaniket", href: links.youtube, Icon: YouTubeMark },
    { label: "Facebook", handle: "ByteWithAniket", href: links.facebook, Icon: FacebookMark },
];

/** The EP02 demo, replayed: 47 requests to an open endpoint, every one accepted. */
function RequestReplay() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: false, amount: 0.5 });
    const reduce = useReducedMotion();
    const [n, setN] = useState(0);
    const [run, setRun] = useState(0);

    useEffect(() => {
        if (!inView || reduce) return;
        let i = 0;
        const id = setInterval(() => {
            i += 1;
            setN(i);
            if (i >= TOTAL) clearInterval(id);
        }, 55);
        return () => clearInterval(id);
    }, [inView, reduce, run]);

    const shown = reduce ? TOTAL : n;
    const lines = Array.from({ length: shown }, (_, k) => k + 1).slice(-9);
    const finished = shown >= TOTAL;

    return (
        <div ref={ref} className="flex h-full flex-col font-mono text-[10.5px] leading-[1.55] sm:text-[11px]">
            <p className="text-muted">
                <span className="text-signal">$</span> ./hit-endpoint.sh --times 47
            </p>
            <div className="mt-2 flex-1 overflow-hidden">
                {lines.map((k) => (
                    <motion.p
                        key={`${run}-${k}`}
                        initial={reduce ? false : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.18 }}
                        className="whitespace-nowrap text-ink/80"
                    >
                        <span className="text-muted">#{k.toString().padStart(2, "0")}</span> POST /chat <span className="text-emerald-400">200</span>{" "}
                        <span className="text-ember">no auth</span>
                    </motion.p>
                ))}
            </div>
            <div className="mt-3 border-t border-line pt-3">
                <div className="flex items-baseline justify-between">
                    <span className="text-muted">succeeded</span>
                    <span className="font-sans text-2xl font-bold tabular-nums text-ink">
                        {shown}
                        <span className="text-muted">/{TOTAL}</span>
                    </span>
                </div>
                <div className="flex items-baseline justify-between">
                    <span className="text-muted">authenticated</span>
                    <span className="font-sans text-2xl font-bold tabular-nums text-ember">0</span>
                </div>
            </div>
            <button
                type="button"
                onClick={() => {
                    setN(0);
                    setRun((r) => r + 1);
                }}
                disabled={!finished || !!reduce}
                className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full border border-line px-3 py-1 font-sans text-xs text-muted transition-colors enabled:hover:border-ink enabled:hover:text-ink disabled:opacity-40"
            >
                <RotateCcw size={12} aria-hidden /> Replay the test
            </button>
        </div>
    );
}

/** A phone-shaped frame that tilts toward the pointer. */
function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const reduce = useReducedMotion();
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 18 });
    const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 18 });

    return (
        <div className={`[perspective:1100px] ${className}`}>
            <motion.div
                onPointerMove={(e) => {
                    if (reduce || e.pointerType !== "mouse") return;
                    const r = e.currentTarget.getBoundingClientRect();
                    mx.set((e.clientX - r.left) / r.width - 0.5);
                    my.set((e.clientY - r.top) / r.height - 0.5);
                }}
                onPointerLeave={() => {
                    mx.set(0);
                    my.set(0);
                }}
                style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
                className="relative aspect-[9/16] w-full rounded-[2rem] border border-line bg-[#070c18] p-2.5 shadow-[0_30px_80px_-30px_rgba(91,140,255,0.45)]"
            >
                <div aria-hidden className="absolute left-1/2 top-2.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
                <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-night">{children}</div>
            </motion.div>
        </div>
    );
}

/** Cover for an episode: the original Reel cover if supplied, otherwise a typographic one. */
function Cover({ ep, big = false }: { ep: Episode; big?: boolean }) {
    if (ep.cover) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={ep.cover} alt="" loading="lazy" className="h-full w-full object-cover" />;
    }
    const warm = ep.ep !== "EP03";
    return (
        <div className="relative flex h-full flex-col justify-between overflow-hidden p-3">
            <div
                aria-hidden
                className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl ${warm ? "bg-ember/35" : "bg-signal/40"}`}
            />
            <div aria-hidden className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-signal/25 blur-3xl" />
            <span className="relative font-mono text-xs text-muted">{ep.ep}</span>
            <p className={`relative font-bold leading-[1.1] text-ink ${big ? "font-semiwide text-2xl" : "text-[13px]"}`}>{ep.hook}</p>
        </div>
    );
}

export function Videos() {
    const [featured, ...rest] = episodes;

    return (
        <section id="videos" aria-labelledby="videos-title" className="relative scroll-mt-20 overflow-hidden">
            <DrawLine />
            {/* soft light from the portrait's two colours */}
            <div aria-hidden className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-ember/10 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-signal/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
                    {/* intro */}
                    <div className="lg:col-span-5">
                        <Reveal>
                            <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-muted">
                                ByteWithAniket
                                <span className="rounded-full bg-ember/15 px-2 py-0.5 text-xs font-medium text-ember">Hinglish</span>
                            </p>
                        </Reveal>
                        <RevealText id="videos-title" className="font-semiwide mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-ink md:text-5xl">
                            Cybersecurity in 60 seconds or less
                        </RevealText>
                        <Reveal delay={0.1}>
                            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/80">
                                Outside the day job I make short videos in Hindi and English. I take a question someone might ask while building or using an app, test it in a controlled demo, and explain what&apos;s going on: AI app security, API design, encryption and digital privacy.
                            </p>
                            <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
                                They&apos;re for engineering students, early-career developers and anyone curious about how their data is protected.
                            </p>
                        </Reveal>

                        <ul className="mt-9 space-y-3">
                            {channels.map((c, i) => (
                                <Reveal as="li" key={c.label} delay={0.15 + i * 0.08}>
                                    <a
                                        href={c.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center gap-4 rounded-2xl border border-line bg-panel/60 px-4 py-3.5 transition-colors hover:border-ink/40 hover:bg-panel"
                                    >
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night text-ink transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                                            <c.Icon />
                                        </span>
                                        <span className="flex-1">
                                            <span className="block font-medium text-ink">{c.label}</span>
                                            <span className="block text-sm text-muted">{c.handle}</span>
                                        </span>
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden
                                            className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                                        />
                                        <span className="sr-only">(opens in a new tab)</span>
                                    </a>
                                </Reveal>
                            ))}
                        </ul>
                    </div>

                    {/* featured EP02 */}
                    <div className="lg:col-span-7">
                        <Reveal className="grid items-center gap-8 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-10">
                            <Phone className="mx-auto w-full max-w-[15rem]">
                                <div className="flex h-full flex-col p-4 pt-9">
                                    <RequestReplay />
                                </div>
                            </Phone>
                            <div>
                                <p className="font-mono text-sm text-ember">Featured demo, {featured.ep}</p>
                                <h3 className="font-semiwide mt-2 text-3xl font-bold leading-tight text-ink">{featured.title}</h3>
                                <p className="mt-2 text-sm text-muted">{featured.tags.join(", ")}</p>
                                <p className="mt-5 leading-relaxed text-ink/80">{featured.body}</p>
                                <Magnetic className="mt-7" strength={0.18}>
                                    <a
                                        href={featured.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-2.5 font-medium text-night"
                                    >
                                        <span className="relative z-10">{featured.linkLabel}</span>
                                        <ArrowUpRight size={16} aria-hidden className="relative z-10" />
                                        <span
                                            aria-hidden
                                            className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                                        />
                                        <span className="sr-only">on Instagram (opens in a new tab)</span>
                                    </a>
                                </Magnetic>
                            </div>
                        </Reveal>

                        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
                            {rest.map((ep, i) => (
                                <Reveal as="li" key={ep.ep} delay={0.08 * i}>
                                    <a
                                        href={ep.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex h-full gap-4 rounded-2xl border border-line bg-panel/60 p-3 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-ink/40 hover:bg-panel"
                                    >
                                        <div className="aspect-[9/16] w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-night transition-transform duration-500 group-hover:scale-[1.03] sm:w-28">
                                            <Cover ep={ep} />
                                        </div>
                                        <div className="flex min-w-0 flex-col py-1">
                                            <span className="font-mono text-xs text-muted">{ep.ep}</span>
                                            <h3 className="mt-1 font-semibold leading-snug text-ink transition-colors group-hover:text-signal">{ep.title}</h3>
                                            <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">{ep.body}</p>
                                            <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-ink">
                                                Watch
                                                <ArrowUpRight size={14} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                            </span>
                                            <span className="sr-only">{ep.linkLabel} on Instagram (opens in a new tab)</span>
                                        </div>
                                    </a>
                                </Reveal>
                            ))}
                        </ul>

                        <Reveal delay={0.1}>
                            <a href={links.instagramReels} target="_blank" rel="noopener noreferrer" className="link-draw mt-8 inline-block font-medium text-ink">
                                See all Reels on Instagram
                            </a>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
