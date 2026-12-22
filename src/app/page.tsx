import { Navbar } from "@/components/Navbar";
import { PortraitBackdrop } from "@/components/PortraitBackdrop";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { RoadmapBand } from "@/components/RoadmapBand";
import { Writing } from "@/components/Writing";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { JsonLd, personLd, profilePageLd, websiteLd } from "@/lib/seo";

export default function Home() {
    return (
        <>
            <JsonLd data={[personLd, websiteLd, profilePageLd]} />
            <PortraitBackdrop />
            <Navbar />
            <main className="relative z-10">
                <Hero />
                {/* Content sits on a translucent layer so the portrait keeps moving faintly behind it */}
                <div className="bg-night/95">
                    <About />
                    <Experience />
                    <Projects />
                    <RoadmapBand />
                    <Writing />
                    <Skills />
                    <Contact />
                </div>
            </main>
            <div className="relative z-10 bg-night">
                <Footer />
            </div>
        </>
    );
}
