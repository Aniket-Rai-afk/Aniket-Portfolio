import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site";
import { DrawLine, Reveal, RevealText } from "./motion";

export function Projects() {
    return (
        <section id="projects" className="scroll-mt-20">
            <DrawLine />
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <RevealText className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Projects</RevealText>
                <p className="mt-4 max-w-xl text-lg text-muted">Detection work from before and alongside the day job.</p>

                <ul className="mt-14 border-t border-line">
                    {projects.map((p, i) => {
                        const inner = (
                            <>
                                <div className="md:col-span-5">
                                    <h3 className="text-xl font-semibold text-ink md:text-2xl">
                                        {p.title}
                                        {p.link && (
                                            <ArrowUpRight
                                                aria-hidden
                                                size={20}
                                                className="ml-1 inline-block align-baseline text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                                            />
                                        )}
                                    </h3>
                                    <p className="mt-1.5 font-mono text-sm text-muted">{p.stack}</p>
                                </div>
                                <p className="leading-relaxed text-ink/80 md:col-span-7">{p.result}</p>
                            </>
                        );
                        return (
                            <Reveal as="li" key={p.title} delay={i * 0.08} className="group/row relative border-b border-line">
                                {/* panel that sweeps in behind the row on hover */}
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-0 -z-0 origin-left scale-x-0 bg-panel transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:scale-x-100"
                                />
                                {p.link ? (
                                    <a
                                        href={p.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative grid gap-3 py-8 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-cols-12 md:gap-10 md:hover:px-6"
                                    >
                                        {inner}
                                        <span className="sr-only">(source on GitHub, opens in a new tab)</span>
                                    </a>
                                ) : (
                                    <div className="relative grid gap-3 py-8 md:grid-cols-12 md:gap-10">{inner}</div>
                                )}
                            </Reveal>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
