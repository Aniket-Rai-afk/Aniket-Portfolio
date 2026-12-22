"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { links } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";

const field =
    "w-full rounded-md border border-line bg-panel px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-signal focus:outline-none";

export function Contact() {
    const [status, setStatus] = useState<Status>("idle");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        emailjs.sendForm("service_jch7z9a", "template_ket11md", form, "3QNtVGYw7wuESBADB").then(
            () => {
                setStatus("sent");
                form.reset();
            },
            (error) => {
                setStatus("failed");
                console.error(error);
            }
        );
    };

    return (
        <section id="contact" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:grid-cols-2 md:gap-20 md:px-8 md:py-32">
                <div>
                    <h2 className="font-wide text-5xl font-extrabold leading-[0.95] tracking-tight text-ink md:text-6xl">
                        Let&apos;s talk
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
                        Hiring for AI security, detection engineering or SecOps automation? Or want a second pair of eyes on an LLM feature before it ships? Send me a note.
                    </p>
                    <dl className="mt-10 space-y-5">
                        <div>
                            <dt className="text-sm text-muted">Email</dt>
                            <dd><a href={`mailto:${links.email}`} className="text-lg text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{links.email}</a></dd>
                        </div>
                        <div>
                            <dt className="text-sm text-muted">LinkedIn</dt>
                            <dd><a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-lg text-ink underline decoration-line underline-offset-4 hover:decoration-ink">aniket-rai-694b5b244</a></dd>
                        </div>
                        <div>
                            <dt className="text-sm text-muted">GitHub</dt>
                            <dd><a href={links.github} target="_blank" rel="noopener noreferrer" className="text-lg text-ink underline decoration-line underline-offset-4 hover:decoration-ink">Aniket-Rai-afk</a></dd>
                        </div>
                    </dl>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-describedby="form-status">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="flex flex-col gap-2 text-sm text-muted">
                            Name
                            <input type="text" name="name" required autoComplete="name" className={field} />
                        </label>
                        <label className="flex flex-col gap-2 text-sm text-muted">
                            Email
                            <input type="email" name="email" required autoComplete="email" className={field} />
                        </label>
                    </div>
                    <label className="flex flex-col gap-2 text-sm text-muted">
                        Message
                        <textarea name="message" rows={6} required className={`${field} resize-none`} />
                    </label>
                    <div className="flex flex-wrap items-center gap-5">
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="rounded-full bg-ember px-7 py-3 font-medium text-night transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                        >
                            {status === "sending" ? "Sending…" : "Send message"}
                        </button>
                        <p id="form-status" role="status" className="text-sm">
                            {status === "sent" && <span className="text-emerald-400">Message sent. I&apos;ll reply by email.</span>}
                            {status === "failed" && (
                                <span className="text-ember">
                                    The message didn&apos;t send. Try again, or email {links.email} directly.
                                </span>
                            )}
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
