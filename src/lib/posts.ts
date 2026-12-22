// Blog post index, shared by the /blogs page and the home page.

export type BlogPost = {
    id: string;
    title: string;
    link: string;
    summary: string;
    image: string;
    date: string;
    author: string;
    readTime: string;
    tags: string[];
};

export const blogs: BlogPost[] = [
    {
        id: 'starlink-mesh-dec-2025',
        title: "How Starlink Handles Internet in Low Earth Orbit — Deep Dive Into Mesh Networking in Space",
        summary: "Starlink doesn’t just provide internet from space. It routes the internet in space. A deep dive into laser crosslinks, orbital mesh networking, and how they solve congestion in LEO.",
        date: "Dec 07, 2025",
        author: "Aniket Rai",
        tags: ["Space Tech", "Networking", "Cloud Architecture"],
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1080&auto=format&fit=crop",
        link: "/posts/starlink-mesh"
    },
    {
        id: 'midnight-blizzard-oct-2024',
        title: "When Identity Became the New Attack Surface — Technical Breakdown of the Midnight Blizzard Breach",
        summary: "They didn't break a firewall or exploit a zero-day. They forged an identity. A breakdown of the Microsoft Midnight Blizzard incident showing why identity is the new perimeter.",
        date: "Oct 27, 2024",
        author: "Aniket Rai",
        tags: ["Identity Security", "Cloud Security", "Breach Analysis"],
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1080&auto=format&fit=crop",
        link: "/posts/midnight-blizzard"
    },
    {
        id: 'crowdstrike-outage-nov-2024',
        title: "When One Update Took Down the World — Technical Breakdown of the CrowdStrike Global Outage",
        summary: "Flights canceled, banks offline, and millions of BSODs. A deep look at how a single kernel driver update crashed the modern world.",
        date: "Nov 22, 2024",
        author: "Aniket Rai",
        tags: ["Security", "Infrastructure", "Kernel"],
        readTime: "10 min read",
        image: "https://images.unsplash.com/photo-1624969862644-791f3dc98927?q=80&w=1080&auto=format&fit=crop",
        link: "/posts/crowdstrike-outage"
    },
    {
        id: 'nasa-dtn-oct-2025',
        title: "How NASA Routes Internet in Space — Engineering Behind Delay-Tolerant Networking",
        summary: "When people talk about “Internet in space,” they usually imagine a Wi-Fi router on a satellite. The real story is far more interesting. NASA’s solution is Delay-Tolerant Networking.",
        date: "Oct 15, 2025",
        author: "Aniket Rai",
        tags: ["Networking", "Space Tech", "Engineering"],
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1080&auto=format&fit=crop",
        link: "/posts/nasa-dtn"
    },
    {
        id: 'cloudflare-outage-nov-2025',
        title: "When Cloudflare Went Down — Breakdown of the November 2025 Internet Outage",
        summary: "A clear, research-based breakdown of the massive Cloudflare outage: what caused it, which global systems failed, how Cloudflare recovered, and what to learn from it.",
        date: "Nov 15, 2025",
        author: "Aniket Rai",
        tags: ["Cloud", "Security", "Outage Analysis"],
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1080&auto=format&fit=crop",
        link: "/posts/cloudflare-outage"
    }
];
