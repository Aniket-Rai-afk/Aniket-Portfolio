import { links } from "@/lib/site";

const facts = [
    { k: "Role", v: "AI Security Engineer at Clarity2Cloud Technology, since October 2026" },
    { k: "Before that", v: "Cybersecurity Engineer at Clarity2Cloud, November 2025 to October 2026" },
    { k: "Focus", v: "AI alert triage, LLM evaluation and guardrails, SIEM and incident response" },
    { k: "Based in", v: "Noida, Uttar Pradesh, India" },
    { k: "Education", v: "B.Tech in Computer Science and Engineering, VIT Vellore, 2021 to 2025" },
    { k: "Certified", v: "Certified Ethical Hacker (CEH); CompTIA SecAI+ in progress" },
];

export function About() {
    return (
        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
                <div>
                    <h2 id="about-title" className="font-semiwide text-4xl font-bold tracking-tight text-ink md:text-5xl">
                        About me
                    </h2>
                    <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink/85">
                        <p>
                            I&apos;m Aniket Rai, an AI security engineer. I build AI agents that triage security alerts, and the guardrails that stop those agents from doing more than they should.
                        </p>
                        <p>
                            At Clarity2Cloud my pipeline has processed more than 10,000 live Wazuh alerts: it removes duplicates, enriches IPs with threat intelligence, lets self-hosted models label each event and hands real incidents to an analyst. The agents can classify and report. Containment stays with people.
                        </p>
                        <p>
                            I started as a cybersecurity engineer doing SIEM rollouts, VAPT and incident response, and I still do that work. I also wrote a free{" "}
                            <a href={links.roadmap} target="_blank" rel="noopener noreferrer" className="text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal">
                                cybersecurity engineer roadmap
                            </a>{" "}
                            for people starting out.
                        </p>
                    </div>
                </div>

                <dl className="self-start border-t border-line">
                    {facts.map((f) => (
                        <div key={f.k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
                            <dt className="text-sm text-muted">{f.k}</dt>
                            <dd className="text-ink/90">{f.v}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
