import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site";

export function Projects() {
    return (
        <section id="projects" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Projects</h2>
                <p className="mt-4 max-w-xl text-lg text-muted">Detection work from before and alongside the day job.</p>

                <ul className="mt-14 border-t border-line">
                    {projects.map((p) => {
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
                            <li key={p.title} className="border-b border-line">
                                {p.link ? (
                                    <a
                                        href={p.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group grid gap-3 py-8 md:grid-cols-12 md:gap-10"
                                    >
                                        {inner}
                                        <span className="sr-only">(source on GitHub, opens in a new tab)</span>
                                    </a>
                                ) : (
                                    <div className="grid gap-3 py-8 md:grid-cols-12 md:gap-10">{inner}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
