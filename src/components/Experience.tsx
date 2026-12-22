import { jobs } from "@/lib/site";

export function Experience() {
    return (
        <section id="experience" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <h2 className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">Experience</h2>

                <div className="mt-14 divide-y divide-line border-y border-line">
                    {jobs.map((job) => (
                        <article key={job.company} className="grid gap-6 py-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
                            <h3 className="font-semiwide text-xl font-semibold text-ink md:text-2xl">{job.company}</h3>

                            <ol className="space-y-10">
                                {job.roles.map((role, i) => {
                                    const tone = role.current ? "text-signal" : job.roles.length > 1 ? "text-ember" : "text-ink";
                                    const dot = role.current ? "bg-signal" : job.roles.length > 1 ? "bg-ember" : "bg-muted";
                                    return (
                                        <li key={role.title} className="relative pl-7">
                                            <span aria-hidden className={`absolute left-0 top-2.5 h-2.5 w-2.5 rounded-full ${dot}`} />
                                            {i < job.roles.length - 1 && (
                                                <span aria-hidden className="absolute left-[4.5px] top-6 -bottom-8 w-px bg-gradient-to-b from-signal to-ember" />
                                            )}
                                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                                <p className={`text-lg font-semibold ${tone}`}>{role.title}</p>
                                                <p className="font-mono text-sm text-muted">
                                                    {role.current ? "Current role" : job.roles.length > 1 ? `From ${role.dates}` : role.dates}
                                                </p>
                                            </div>
                                            <ul className="mt-4 space-y-2.5">
                                                {role.points.map((pt) => (
                                                    <li key={pt} className="max-w-[68ch] leading-relaxed text-muted">
                                                        {pt}
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    );
                                })}
                            </ol>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
