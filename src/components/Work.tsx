import { TriageConsole } from "./TriageConsole";

export function Work() {
    return (
        <section id="work" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
                <div className="grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-end md:gap-16">
                    <h2 className="font-semiwide text-4xl font-bold leading-[1.05] tracking-tight text-ink md:text-6xl">
                        Run my alert pipeline yourself
                    </h2>
                    <p className="text-lg leading-relaxed text-ink/80">
                        At Clarity2Cloud I built a multi-agent XDR pipeline that has processed more than 10,000 live Wazuh alerts. This is a small, honest copy of it with six sample alerts. Step through it, then try to sneak an instruction past the guard.
                    </p>
                </div>
                <div className="mt-12">
                    <TriageConsole />
                </div>
            </div>
        </section>
    );
}
