import type { Metadata } from "next";
import { blogs } from "./posts";
import { links } from "./site";

export const SITE_URL = "https://aniket-rai-portfolio.netlify.app";
export const OG_IMAGE = "/og.jpg";

const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Aniket Rai",
    jobTitle: "AI Security Engineer",
    description:
        "AI Security Engineer who builds AI agents that triage security alerts, and the guardrails that keep analysts in control. Previously a cybersecurity engineer working on SIEM, VAPT, cloud security and incident response.",
    url: SITE_URL,
    image: `${SITE_URL}/assets/profile.png`,
    worksFor: { "@type": "Organization", name: "Clarity2Cloud Technology Pvt. Ltd." },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
    address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "Certified Ethical Hacker (CEH)", credentialCategory: "certification", recognizedBy: { "@type": "Organization", name: "EC-Council" } },
    ],
    knowsAbout: [
        "AI security",
        "LLM evaluation",
        "Prompt injection defense",
        "AI alert triage",
        "Security operations (SecOps)",
        "Wazuh",
        "SIEM",
        "XDR",
        "Incident response",
        "Detection engineering",
        "Threat intelligence",
        "AWS security",
        "Network segmentation",
        "Python",
        "FastAPI",
        "Self-hosted LLMs (vLLM)",
        "Model Context Protocol (MCP)",
    ],
    sameAs: [links.github, links.linkedin, links.roadmap, links.instagram, links.youtube, links.facebook],
};

export const personLd = { "@context": "https://schema.org", ...person };

export const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Aniket Rai — AI Security Engineer",
    inLanguage: "en",
    author: { "@id": `${SITE_URL}/#person` },
};

export const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    name: "Aniket Rai — AI Security Engineer",
    dateModified: "2026-12-22",
    mainEntity: { "@id": `${SITE_URL}/#person` },
};

export function JsonLd({ data }: { data: object | object[] }) {
    return (
        <script
            type="application/ld+json"
            // JSON.stringify output is safe here: all values are static strings we control.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

function post(slug: string) {
    const p = blogs.find((b) => b.link === `/posts/${slug}`);
    if (!p) throw new Error(`Unknown post ${slug}`);
    return p;
}

const plainTitle = (t: string) => t.split(" — ")[0];

export function postMetadata(slug: string): Metadata {
    const p = post(slug);
    const url = `${SITE_URL}/posts/${slug}`;
    return {
        title: plainTitle(p.title),
        description: p.summary,
        alternates: { canonical: url },
        keywords: p.tags,
        authors: [{ name: "Aniket Rai", url: SITE_URL }],
        openGraph: {
            type: "article",
            url,
            title: p.title,
            description: p.summary,
            publishedTime: new Date(p.date).toISOString(),
            authors: ["Aniket Rai"],
            images: [p.image],
        },
        twitter: { card: "summary_large_image", title: p.title, description: p.summary, images: [p.image] },
    };
}

export function postLd(slug: string) {
    const p = post(slug);
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: p.title,
        description: p.summary,
        image: p.image,
        datePublished: new Date(p.date).toISOString().slice(0, 10),
        author: { "@type": "Person", name: "Aniket Rai", url: SITE_URL },
        publisher: { "@type": "Person", name: "Aniket Rai", url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/posts/${slug}`,
        keywords: p.tags.join(", "),
        timeRequired: `PT${parseInt(p.readTime, 10)}M`,
    };
}
