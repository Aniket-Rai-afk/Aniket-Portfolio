import { certifications, skills } from "@/lib/site";

export function Skills() {
    return (
        <section id="skills" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto grid max-w-6xl gap-16 px-5 py-24 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:px-8 md:py-32">
                <div>
                    <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Skills</h2>
                    <dl className="mt-12 space-y-7">
                        {skills.map((s) => (
                            <div key={s.group} className="grid gap-1.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                                <dt className="font-medium text-ink">{s.group}</dt>
                                <dd className="leading-relaxed text-muted">{s.items}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div id="certifications" className="scroll-mt-20">
                    <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Certifications</h2>
                    <ul className="mt-12 divide-y divide-line border-y border-line">
                        {certifications.map((c) => (
                            <li key={c.name} className="flex items-baseline justify-between gap-4 py-4">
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
                                {c.date && (
                                    <span className={`shrink-0 font-mono text-sm ${c.inProgress ? "text-ember" : "text-muted"}`}>{c.date}</span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
