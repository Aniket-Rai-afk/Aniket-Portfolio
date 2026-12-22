import { links } from "@/lib/site";

export function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
                <p>
                    © {new Date().getFullYear()} Aniket Rai, AI Security Engineer. Noida, India.
                </p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    <li><a className="hover:text-ink" href="/ai-security-engineer">What an AI security engineer does</a></li>
                    <li><a className="hover:text-ink" href={links.roadmap} target="_blank" rel="noopener noreferrer">Cybersecurity roadmap</a></li>
                    <li><a className="hover:text-ink" href="/blogs">Writing</a></li>
                    <li><a className="hover:text-ink" href={links.resume} target="_blank" rel="noopener noreferrer">Resume</a></li>
                    <li><a className="hover:text-ink" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a className="hover:text-ink" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                </ul>
            </div>
        </footer>
    );
}
