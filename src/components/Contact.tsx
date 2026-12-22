"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Avatar, type Mood } from "./Avatar";
import { links } from "@/lib/site";
import { DrawLine, RevealText } from "./motion";

type Status = "idle" | "sending" | "sent" | "failed";

const field =
    "w-full rounded-lg border border-line bg-night px-4 py-3.5 text-ink placeholder:text-muted/50 transition-colors focus:border-signal focus:outline-none";

const HAPPY = ["Yay, a visitor!", "That tickles!", "You found me again.", "Okay okay, I'm excited."];

const WIDE = "(min-width: 1024px)";
function useWide() {
    return useSyncExternalStore(
        (cb) => {
            const mq = window.matchMedia(WIDE);
            mq.addEventListener("change", cb);
            return () => mq.removeEventListener("change", cb);
        },
        () => window.matchMedia(WIDE).matches,
        () => false
    );
}

export function Contact() {
    const [status, setStatus] = useState<Status>("idle");
    const [copied, setCopied] = useState(false);
    const [mood, setMood] = useState<Mood>("idle");
    const [say, setSay] = useState<string | null>(null);
    const [look, setLook] = useState<{ x: number; y: number } | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const happyIdx = useRef(0);
    const wide = useWide();

    const react = (m: Mood, text: string | null, ms = 2600) => {
        if (timer.current) clearTimeout(timer.current);
        setMood(m);
        setSay(text);
        timer.current = setTimeout(() => {
            setMood("idle");
            setSay(null);
        }, ms);
    };
    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    // On wide screens the form is to his left; on small screens he stands on top of it.
    const towardForm = wide ? { x: -1, y: 0.25 } : { x: -0.3, y: 1 };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        react("curious", "Sending it now…", 8000);
        emailjs.sendForm("service_jch7z9a", "template_ket11md", form, "3QNtVGYw7wuESBADB").then(
            () => {
                setStatus("sent");
                form.reset();
                react("happy", "Got it! I'll reply by email.", 4000);
            },
            (error) => {
                setStatus("failed");
                react("talk", "That didn't send. Try the email link?", 4000);
                console.error(error);
            }
        );
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(links.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${links.email}`;
        }
    };

    return (
        <section id="contact" className="scroll-mt-20">
            <DrawLine />
            <div className="mx-auto grid max-w-6xl gap-16 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div>
                    <RevealText stagger={0.12} className="font-wide text-[clamp(3.4rem,9vw,6.5rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-ink">
                        Say hi.
                    </RevealText>
                    <p className="mt-7 max-w-md text-lg leading-relaxed text-ink/80">
                        Hiring for AI security, detection engineering or SecOps automation? Want a second pair of eyes on an LLM feature before it ships? I reply to every message.
                    </p>

                    <ul className="mt-10 divide-y divide-line border-y border-line">
                        <li className="flex items-center justify-between gap-3 py-4">
                            <a href={`mailto:${links.email}`} className="min-w-0 group">
                                <span className="block text-sm text-muted">Email</span>
                                <span className="block truncate text-lg text-ink group-hover:text-signal">{links.email}</span>
                            </a>
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm text-ink transition-colors hover:border-ink"
                                aria-live="polite"
                            >
                                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                                {copied ? "Copied" : "Copy"}
                            </button>
                        </li>
                        {[
                            { label: "LinkedIn", value: "aniket-rai-694b5b244", href: links.linkedin },
                            { label: "GitHub", value: "Aniket-Rai-afk", href: links.github },
                            { label: "Resume", value: "AI Security Engineer, PDF", href: links.resume },
                        ].map((c) => (
                            <li key={c.label}>
                                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 py-4">
                                    <span className="min-w-0">
                                        <span className="block text-sm text-muted">{c.label}</span>
                                        <span className="block truncate text-lg text-ink group-hover:text-signal">{c.value}</span>
                                    </span>
                                    <ArrowUpRight size={20} aria-hidden className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Form box with Aniket leaning on it */}
                <div className="relative mt-44 flex items-end lg:mt-0">
                    <form
                        onSubmit={handleSubmit}
                        onPointerEnter={() => {
                            setLook(towardForm);
                            if (mood === "idle") react("curious", "Ooh, writing to me?", 2200);
                        }}
                        onPointerLeave={() => setLook(null)}
                        onFocus={() => setLook(towardForm)}
                        onBlur={() => setLook(null)}
                        className="relative z-10 flex flex-1 flex-col gap-5 rounded-2xl border border-line bg-panel p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] md:p-8"
                        aria-describedby="form-status"
                    >
                        <p className="font-semiwide text-xl font-semibold text-ink">Send a message</p>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="flex flex-col gap-2 text-sm text-muted">
                                Your name
                                <input type="text" name="name" required autoComplete="name" className={field} />
                            </label>
                            <label className="flex flex-col gap-2 text-sm text-muted">
                                Your email
                                <input type="email" name="email" required autoComplete="email" className={field} />
                            </label>
                        </div>
                        <label className="flex flex-col gap-2 text-sm text-muted">
                            Message
                            <textarea name="message" rows={6} required className={`${field} resize-none`} placeholder="What are you working on?" />
                        </label>
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="rounded-lg bg-ember px-7 py-3.5 font-semibold text-night transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                        >
                            {status === "sending" ? "Sending…" : status === "sent" ? "Send another" : "Send message"}
                        </button>
                        <p id="form-status" role="status" className="min-h-5 text-sm">
                            {status === "sent" && <span className="text-emerald-400">Message sent. I&apos;ll reply by email.</span>}
                            {status === "failed" && (
                                <span className="text-ember">The message didn&apos;t send. Try again, or email {links.email} directly.</span>
                            )}
                        </p>
                    </form>

                    <div
                        className="absolute bottom-full right-6 z-20 h-36 aspect-[140/220] cursor-pointer lg:relative lg:bottom-auto lg:right-auto lg:-ml-4 lg:h-64 lg:shrink-0 lg:origin-bottom lg:-rotate-[5deg]"
                        onClick={() => react("happy", HAPPY[happyIdx.current++ % HAPPY.length])}
                        onPointerEnter={() => mood === "idle" && react("wave", "Hey! Over here.", 1800)}
                        role="button"
                        tabIndex={0}
                        aria-label="Cartoon Aniket. Activate to cheer him up."
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                react("happy", HAPPY[happyIdx.current++ % HAPPY.length]);
                            }
                        }}
                    >
                        <Avatar mood={mood} say={say} look={look} lean={wide} bubbleSide="left" className="h-full w-full" />
                    </div>
                </div>
            </div>
        </section>
    );
}
