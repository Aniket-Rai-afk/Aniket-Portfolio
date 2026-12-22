import { pipeline } from "@/lib/site";

// Each step shifts from ember (raw threat data) toward signal (handled by defense).
const stepColors = ["#ff7a3d", "#e47d62", "#b9838f", "#8a88c4", "#5b8cff"];

export function Work() {
    return (
        <section id="work" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:px-8 md:py-32">
                <div className="md:sticky md:top-28 md:self-start">
                    <h2 className="font-semiwide text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
                        What I&apos;m building
                    </h2>
                    <p className="mt-6 text-lg leading-relaxed text-ink/80">
                        A multi-agent XDR pipeline at Clarity2Cloud. It has processed more than 10,000 live Wazuh alerts and turns them into incident timelines an analyst can read in minutes.
                    </p>
                    <p className="mt-4 leading-relaxed text-muted">
                        The agents are deliberately limited. They classify and report; containment stays with people. I measure them against a 40-alert review set, so a prompt change has to prove it&apos;s better before it ships.
                    </p>
                </div>

                <ol className="relative">
                    {pipeline.map((p, i) => (
                        <li key={p.step} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 pb-10 last:pb-0">
                            {i < pipeline.length - 1 && (
                                <span
                                    aria-hidden
                                    className="absolute left-[1.07rem] top-9 bottom-0 w-px"
                                    style={{ background: `linear-gradient(${stepColors[i]}, ${stepColors[i + 1]})` }}
                                />
                            )}
                            <span
                                className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border font-mono text-sm"
                                style={{ borderColor: stepColors[i], color: stepColors[i] }}
                            >
                                {i + 1}
                            </span>
                            <div className="pt-1">
                                <h3 className="text-xl font-semibold text-ink">{p.step}</h3>
                                <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                                <p className="mt-4 overflow-x-auto whitespace-nowrap rounded-md border border-line bg-panel px-4 py-3 font-mono text-[13px] text-ink/85">
                                    <span aria-hidden className="mr-3" style={{ color: stepColors[i] }}>›</span>
                                    {p.sample}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
