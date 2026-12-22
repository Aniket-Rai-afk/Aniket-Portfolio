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
                        className="border-b border-line py-6 md:py-8"
                        items={focus.map((f) => (
                            <span key={f} className="font-wide whitespace-nowrap text-[clamp(1.6rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.02em] text-ink/90">
                                {f}
                            </span>
                        ))}
                    />
                    <About />
                    <Experience />
                    <Projects />
                    <Videos />
                    <RoadmapBand />
                    <Writing />
                    <Skills />
                    <Contact />
                </RiseSheet>
            </main>
            <div className="relative z-10 bg-night">
                <Footer />
            </div>
        </>
    );
}
