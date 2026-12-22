import { links, roadmapPhases } from "@/lib/site";
import { Magnetic, RevealText } from "./motion";
import { PhaseGrid } from "./PhaseGrid";

export function RoadmapBand() {
    return (
        <section id="roadmap" aria-labelledby="roadmap-title" className="scroll-mt-20 border-y border-line bg-panel">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
                <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end">
                    <div>
                        <RevealText id="roadmap-title" className="font-semiwide text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
                            The roadmap I wish I&apos;d had
                        </RevealText>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
                            I wrote a free, phased path from zero to production-ready cybersecurity engineer: 10 phases, 21 modules and 3 capstones, with labs, real commands and interview questions. It now includes an AI security engineer career path.
                        </p>
                    </div>
                    <div className="md:justify-self-end">
                        <Magnetic>
                            <a
                                href={links.roadmap}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex overflow-hidden rounded-full bg-ember px-6 py-3 font-medium text-night"
                            >
                                <span className="relative z-10">Open the roadmap</span>
                                <span
                                    aria-hidden
                                    className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                                />
                            </a>
                        </Magnetic>
                    </div>
                </div>

                <PhaseGrid phases={roadmapPhases} />
            </div>
        </section>
    );
}
