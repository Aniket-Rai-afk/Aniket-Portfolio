"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { links, navItems } from "@/lib/site";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 24);
            // Tuck the bar away while reading down; bring it back on any scroll up.
            if (Math.abs(y - lastY) > 6) {
                setHidden(y > lastY && y > 400);
                lastY = y;
            }
        };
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
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled || open ? "border-b border-line bg-night/[0.97]" : "border-b border-transparent bg-transparent"
            } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
                <Link href="/" className="font-semiwide text-[15px] font-semibold tracking-tight text-ink">
                    Aniket Rai
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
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
                            <Link key={item.label} href={item.href} className="link-draw pb-1 text-sm text-muted transition-colors hover:text-ink">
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
                    className="-mr-2 p-2 text-ink lg:hidden"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((s) => !s)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            <AnimatePresence>
            {open && (
                <motion.nav
                    id="mobile-menu"
                    aria-label="Main"
                    className="overflow-hidden border-t border-line px-5 lg:hidden"
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                    <ul className="flex flex-col pt-2">
                        {navItems.map((item, i) => (
                            <motion.li
                                key={item.label}
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.05 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <a
                                    href={item.href}
                                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-1 py-3 text-lg text-ink"
                                >
                                    {item.label}
                                    {item.external && <ArrowUpRight size={16} aria-hidden />}
                                </a>
                            </motion.li>
                        ))}
                    </ul>
                    <a
                        href={links.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-6 mt-3 inline-block rounded-full bg-ember px-5 py-2.5 font-medium text-night"
                    >
                        Download resume
                    </a>
                </motion.nav>
            )}
            </AnimatePresence>
        </header>
    );
}
