import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { RoadmapBand } from "@/components/RoadmapBand";
import { Skills } from "@/components/Skills";
import { Writing } from "@/components/Writing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Work />
                <Experience />
                <Projects />
                <RoadmapBand />
                <Skills />
                <Writing />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
