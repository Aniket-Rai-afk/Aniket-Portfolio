import { Navbar } from "@/components/Navbar";
import { PortraitBackdrop } from "@/components/PortraitBackdrop";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Videos } from "@/components/Videos";
import { RoadmapBand } from "@/components/RoadmapBand";
import { Writing } from "@/components/Writing";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Marquee, RiseSheet, ScrollProgress, SmoothScroll } from "@/components/motion";
import { JsonLd, personLd, profilePageLd, websiteLd } from "@/lib/seo";

const focus = ["AI guardrails", "Alert triage agents", "LLM evaluation", "Detection engineering", "Incident response", "Threat intelligence", "Cloud security"];

export default function Home() {
    return (
        <>
            <JsonLd data={[personLd, websiteLd, profilePageLd]} />
            <Preloader />
            <SmoothScroll />
            <ScrollProgress />
            <PortraitBackdrop />
            <Navbar />
            <main className="relative z-10">
                <Hero />
                {/* Content rises over the hero as a sheet; it stays slightly translucent so the portrait keeps moving faintly behind it */}
                <RiseSheet className="bg-night/95">
                    <Marquee
                        className="border-b border-line py-4 md:py-5"
                        items={focus.map((f) => (
                            <span key={f} className="font-semiwide whitespace-nowrap text-[clamp(1.15rem,2.6vw,2rem)] font-bold tracking-[-0.01em] text-ink/85">
                                {f}
                            </span>
                        ))}
                    />
                    <About />
                    <Experience />
                    <Projects />
                    <Skills />
                    <Videos />
                    <RoadmapBand />
                    <Writing />
                    <Contact />
                </RiseSheet>
            </main>
            <div className="relative z-10 bg-night">
                <Footer />
            </div>
        </>
    );
}
