import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BlogSection } from "@/components/ui/blog-section";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
    title: "Writing",
    alternates: { canonical: "/blogs" },
    description: "Technical breakdowns of breaches, outages and network engineering by Aniket Rai: Midnight Blizzard, CrowdStrike, Cloudflare, Starlink and NASA DTN.",
};

export default function BlogsPage() {
    return (
        <>
            <Navbar />
            <main className="relative flex min-h-screen flex-col pt-20">
                <BlogSection />
            </main>
            <Footer />
        </>
    );
}
