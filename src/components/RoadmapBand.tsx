import { links, roadmapPhases } from "@/lib/site";

export function RoadmapBand() {
    return (
        <section id="roadmap" aria-labelledby="roadmap-title" className="scroll-mt-20 border-t border-line bg-panel">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
                <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end">
                    <div>
                        <h2 id="roadmap-title" className="font-semiwide text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
                            The roadmap I wish I&apos;d had
                        </h2>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
                            I wrote a free, phased path from zero to production-ready cybersecurity engineer: 10 phases, 21 modules and 3 capstones, with labs, real commands and interview questions. It now includes an AI security engineer career path.
                        </p>
                    </div>
                    <div className="md:justify-self-end">
                        <a
                            href={links.roadmap}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block rounded-full bg-ember px-6 py-3 font-medium text-night transition-transform hover:-translate-y-0.5"
                        >
                            Open the roadmap
                        </a>
                    </div>
                </div>

                <ol className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-5">
                    {roadmapPhases.map((phase, i) => (
                        <li key={phase} className="bg-night px-4 py-5">
                            <span className="font-mono text-xs text-ember">Phase {i + 1}</span>
                            <p className="mt-1.5 text-sm font-medium leading-snug text-ink">{phase}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
