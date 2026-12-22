"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { links, navItems } from "@/lib/site";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || open ? "bg-night/90 backdrop-blur-md border-b border-line" : "bg-transparent border-b border-transparent"
            }`}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
                <Link href="/" className="font-semiwide text-[15px] font-semibold tracking-tight text-ink">
                    Aniket Rai
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
                    {navItems.map((item) =>
                        item.external ? (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-sm text-muted transition-colors hover:text-ink"
                            >
                                {item.label}
                                <ArrowUpRight size={14} aria-hidden />
                                <span className="sr-only">(opens in a new tab)</span>
                            </a>
                        ) : (
                            <Link key={item.label} href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                                {item.label}
                            </Link>
                        )
                    )}
                    <a
                        href={links.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-ember/60 px-4 py-1.5 text-sm font-medium text-ember transition-colors hover:bg-ember hover:text-night"
                    >
                        Resume
                    </a>
                </nav>

                <button
                    type="button"
                    className="-mr-2 p-2 text-ink md:hidden"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((s) => !s)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="Main" className="border-t border-line px-5 pb-6 pt-2 md:hidden">
                    <ul className="flex flex-col">
                        {navItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-1 py-3 text-lg text-ink"
                                >
                                    {item.label}
                                    {item.external && <ArrowUpRight size={16} aria-hidden />}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <a
                        href={links.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block rounded-full bg-ember px-5 py-2.5 font-medium text-night"
                    >
                        Download resume
                    </a>
                </nav>
            )}
        </header>
    );
}
