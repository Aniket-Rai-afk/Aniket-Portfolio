import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd, SITE_URL, OG_IMAGE } from "@/lib/seo";
import { episodes, jobs, links } from "@/lib/site";

const PATH = "/ai-security-engineer";
const URL = `${SITE_URL}${PATH}`;
const TITLE = "AI Security Engineer: what the job involves and how to become one";
const DESCRIPTION =
    "What an AI security engineer does, from Aniket Rai, an AI Security Engineer in Noida, India: securing LLM apps and agents, AI alert triage, evaluation, skills and how to move into the role.";
const ROADMAP_AI = `${links.roadmap}/ai-security-engineer-roadmap`;

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    keywords: [
        "AI security engineer",
        "what does an AI security engineer do",
        "how to become an AI security engineer",
        "AI security engineer skills",
        "AI security engineer India",
        "LLM security",
        "prompt injection",
        "AI agent security",
        "Aniket Rai",
    ],
    openGraph: {
        type: "article",
        url: URL,
        title: TITLE,
        description: DESCRIPTION,
        authors: ["Aniket Rai"],
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Aniket Rai, AI Security Engineer" }],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const aiRole = jobs[0].roles.find((r) => r.title === "AI Security Engineer")!;
const ep02 = episodes.find((e) => e.ep === "EP02")!;

const skills = [
    { name: "Security fundamentals", body: "Networking, Linux, identity and access, cloud, logging and incident response. AI systems run on the same infrastructure and fail in the same places." },
    { name: "Python and APIs", body: "Most AI applications are a model behind an HTTP API. You need to read, build and break FastAPI-style services: authentication, rate limits, input validation, secrets." },
    { name: "How LLMs fail", body: "Prompt injection, data leakage through context, insecure output handling, excessive agency and over-trusting model output. The OWASP Top 10 for LLM Applications is the usual starting list; MITRE ATLAS maps attacker techniques against AI systems." },
    { name: "Agent permission design", body: "Deciding what an agent may do on its own, what needs a human, and how every action is logged. My agents can classify and report; containment stays with an analyst." },
    { name: "Evaluation", body: "A fixed review set and a way to compare prompt or model changes. Without it you can't tell whether a change made triage better or worse." },
    { name: "Self-hosted model security", body: "Running models on your own infrastructure: API authentication, audit logs, network segmentation and default-deny firewall rules around the inference servers." },
];

const faqs = [
    {
        q: "What does an AI security engineer do?",
        a: "An AI security engineer secures systems that use AI (LLM apps, agents, model APIs and the data they touch) and uses AI to improve security operations, for example automated alert triage, without handing the model more control than it should have.",
    },
    {
        q: "How is an AI security engineer different from a cybersecurity engineer?",
        a: "The fundamentals are the same: networks, identity, cloud, detection and response. An AI security engineer adds model-specific threats such as prompt injection and excessive agency, evaluation of model behaviour, and permission design for agents. I worked as a cybersecurity engineer from November 2025 to October 2026 before moving into the AI security role.",
    },
    {
        q: "Do I need a machine learning background to become an AI security engineer?",
        a: "Not a research background. You need to understand how LLM applications are built and where they fail, be comfortable in Python, and be able to measure model output. Solid security fundamentals matter more at the start.",
    },
    {
        q: "How do I become an AI security engineer?",
        a: "Build security fundamentals first, learn Python and API security, then study LLM failure modes (OWASP Top 10 for LLM Applications, MITRE ATLAS), build an evaluation set for a real AI feature, and ship a small project that secures an AI endpoint. The free AI security engineer roadmap lays this out phase by phase.",
    },
    {
        q: "Which certifications help for AI security?",
        a: "A general security certification such as CEH or Security+ covers the fundamentals. CompTIA SecAI+ is aimed at AI security specifically; I'm working towards it now.",
    },
];

const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${URL}#article`,
            headline: TITLE,
            description: DESCRIPTION,
            url: URL,
            mainEntityOfPage: URL,
            image: `${SITE_URL}${OG_IMAGE}`,
            datePublished: "2026-12-22",
            dateModified: "2026-12-22",
            inLanguage: "en",
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": `${SITE_URL}/#person` },
            about: [
                { "@type": "Occupation", name: "AI Security Engineer", occupationLocation: { "@type": "Country", name: "India" } },
                { "@type": "Thing", name: "LLM security" },
            ],
        },
        {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: "Aniket Rai",
            jobTitle: "AI Security Engineer",
            url: SITE_URL,
            worksFor: { "@type": "Organization", name: "Clarity2Cloud Technology Pvt. Ltd." },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Aniket Rai", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "AI Security Engineer", item: URL },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
    ],
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
    return (
        <h2 id={id} className="font-semiwide mt-20 scroll-mt-24 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            {children}
        </h2>
    );
}

export default function AiSecurityEngineerPage() {
    return (
        <>
            <JsonLd data={articleLd} />
            <Navbar />
            <main className="relative pt-28 md:pt-36">
                <article className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
                    <nav aria-label="Breadcrumb" className="text-sm text-muted">
                        <Link href="/" className="hover:text-ink">Aniket Rai</Link>
                        <span aria-hidden className="mx-2">/</span>
                        <span className="text-ink/80">AI Security Engineer</span>
                    </nav>

                    <h1 className="font-wide mt-6 text-[clamp(2.4rem,6.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-ink">
                        What an AI security engineer does
                    </h1>

                    <p className="mt-8 text-xl leading-relaxed text-ink/90">
                        An AI security engineer keeps AI systems from becoming a new way in, and uses AI to make a security team faster without handing it the keys. I&apos;m{" "}
                        <Link href="/" className="text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal">Aniket Rai</Link>, and this has been my job at Clarity2Cloud Technology in Noida, India, since October 2026. This page explains the role from the inside.
                    </p>

                    <nav aria-label="On this page" className="mt-10 rounded-2xl border border-line bg-panel/60 p-5">
                        <p className="text-sm text-muted">On this page</p>
                        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                            {[
                                ["short-answer", "The two halves of the job"],
                                ["day-to-day", "What I work on"],
                                ["skills", "Skills the role needs"],
                                ["vs-cybersecurity", "AI security vs cybersecurity engineer"],
                                ["become", "How to become one"],
                                ["faq", "Questions people ask"],
                            ].map(([id, label], i) => (
                                <li key={id}>
                                    <a href={`#${id}`} className="text-ink/90 hover:text-signal">
                                        <span className="mr-2 font-mono text-sm text-muted">{i + 1}.</span>
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <H2 id="short-answer">The two halves of the job</H2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-line p-5">
                            <h3 className="text-lg font-semibold text-ember">Securing AI</h3>
                            <p className="mt-2 leading-relaxed text-ink/80">
                                LLM applications, agents and model APIs bring new failure modes: prompt injection, leaking data through context, agents that can do too much, and endpoints anyone can call. You find and close those gaps.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-line p-5">
                            <h3 className="text-lg font-semibold text-signal">AI for security</h3>
                            <p className="mt-2 leading-relaxed text-ink/80">
                                Models can read and sort far more alerts than people can. You build that automation, measure how accurate it is, and decide exactly what it may do without a human.
                            </p>
                        </div>
                    </div>

                    <H2 id="day-to-day">What I work on</H2>
                    <p className="mt-6 leading-relaxed text-ink/80">{aiRole.summary} Concretely:</p>
                    <ul className="mt-5 space-y-4">
                        {aiRole.points.map((pt) => (
                            <li key={pt} className="relative pl-6 leading-relaxed text-ink/85">
                                <span aria-hidden className="absolute left-0 top-[0.65em] h-1.5 w-3 rounded-full bg-signal" />
                                {pt}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 leading-relaxed text-ink/80">
                        That pipeline has processed more than 10,000 live Wazuh alerts so far. The full history is on my{" "}
                        <Link href="/#experience" className="text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal">experience timeline</Link>.
                    </p>

                    <H2 id="skills">Skills the role needs</H2>
                    <dl className="mt-6 divide-y divide-line border-y border-line">
                        {skills.map((s) => (
                            <div key={s.name} className="grid gap-2 py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
                                <dt className="font-semibold text-ink">{s.name}</dt>
                                <dd className="leading-relaxed text-ink/80">{s.body}</dd>
                            </div>
                        ))}
                    </dl>

                    <H2 id="vs-cybersecurity">AI security engineer vs cybersecurity engineer</H2>
                    <p className="mt-6 leading-relaxed text-ink/80">
                        I was a cybersecurity engineer from November 2025 to October 2026: Wazuh SIEM across production hosts, custom detection rules, VAPT, cloud network security and incident response, including a Kafka Connect SSRF investigation mapped to MITRE ATT&amp;CK. Almost all of that still applies. What changed is that some of the systems I protect, and some of the &quot;analysts&quot; doing triage, are now models. They need the same controls as any other service, plus evaluation and tight limits on what they can do.
                    </p>

                    <H2 id="become">How to become an AI security engineer</H2>
                    <ol className="mt-6 space-y-5">
                        {[
                            ["Get the security fundamentals.", "Networking, Linux and Windows, identity, cloud, SIEM and incident response. My free roadmap covers these in ten phases."],
                            ["Learn Python and API security.", "Build a small API, then attack it: missing authentication, no rate limit, secrets in the frontend."],
                            ["Study how LLM applications fail.", "Work through the OWASP Top 10 for LLM Applications and MITRE ATLAS, and reproduce a prompt injection in a test app."],
                            ["Measure before you trust.", "Build a small labelled review set for one AI feature and compare two prompts or models against it."],
                            ["Ship one project that shows both halves.", "For example, an AI triage helper that can only read and report, with authentication, audit logs and an evaluation score."],
                        ].map(([head, body], i) => (
                            <li key={head} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                                <span className="font-wide text-2xl font-extrabold text-ember">{i + 1}</span>
                                <p className="leading-relaxed text-ink/80">
                                    <strong className="font-semibold text-ink">{head}</strong> {body}
                                </p>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href={ROADMAP_AI} className="rounded-full bg-ember px-6 py-3 font-medium text-night transition-transform hover:-translate-y-0.5">
                            Open the AI security engineer roadmap
                        </a>
                        <a href={ep02.link} target="_blank" rel="noopener noreferrer" className="link-draw self-center font-medium text-ink">
                            Watch my 47-request API demo
                        </a>
                    </div>

                    <H2 id="faq">Questions people ask</H2>
                    <div className="mt-6 divide-y divide-line border-y border-line">
                        {faqs.map((f) => (
                            <details key={f.q} className="group py-5">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold text-ink">
                                    <h3>{f.q}</h3>
                                    <span aria-hidden className="mt-1 text-muted transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="mt-3 leading-relaxed text-ink/80">{f.a}</p>
                            </details>
                        ))}
                    </div>

                    <div className="mt-16 rounded-2xl border border-line bg-panel/60 p-6 md:p-8">
                        <p className="font-semiwide text-2xl font-bold text-ink">Hiring for AI security?</p>
                        <p className="mt-2 leading-relaxed text-ink/80">I&apos;m open to new roles. Read my resume or send me a message.</p>
                        <div className="mt-5 flex flex-wrap gap-4">
                            <a href={links.resume} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-2.5 font-medium text-night">
                                Download resume
                            </a>
                            <Link href="/#contact" className="link-draw self-center font-medium text-ink">
                                Get in touch
                            </Link>
                        </div>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}
