"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { introStore } from "@/lib/intro";

const MIN_MS = 900;
const MAX_MS = 2600;
const KEY = "intro-seen";

/**
 * Opening curtain: the name, and a count of how much of the portrait has loaded.
 * Lifts when the first frames are ready (or after a short cap), once per visit.
 */
export function Preloader() {
    const reduce = useReducedMotion();
    const progress = useSyncExternalStore(introStore.subscribe, introStore.getProgress, () => 0);
    const [show, setShow] = useState(true);
    const [start] = useState(() => (typeof performance !== "undefined" ? performance.now() : 0));

    useEffect(() => {
        let seen = false;
        try {
            seen = sessionStorage.getItem(KEY) === "1";
        } catch {}
        const lift = () => {
            setShow(false);
            try {
                sessionStorage.setItem(KEY, "1");
            } catch {}
            // Let the curtain start moving before the hero plays.
            setTimeout(() => introStore.finish(), reduce || seen ? 0 : 350);
        };
        if (reduce || seen) {
            const t = setTimeout(lift, 0);
            return () => clearTimeout(t);
        }
        const elapsed = performance.now() - start;
        if (progress >= 1) {
            const t = setTimeout(lift, Math.max(0, MIN_MS - elapsed));
            return () => clearTimeout(t);
        }
        const cap = setTimeout(lift, Math.max(0, MAX_MS - elapsed));
        return () => clearTimeout(cap);
    }, [progress, reduce, start]);

    useEffect(() => {
        document.documentElement.style.overflow = show ? "hidden" : "";
        return () => {
            document.documentElement.style.overflow = "";
        };
    }, [show]);

    const pct = Math.round(progress * 100);

    return (
        <>
            <noscript>
                <style>{"#intro{display:none!important}"}</style>
            </noscript>
            <AnimatePresence>
                {show && (
                    <motion.div
                        id="intro"
                        aria-hidden
                        className="fixed inset-0 z-[100] flex flex-col justify-between bg-night px-5 py-8 md:px-10 md:py-10"
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        initial={{ clipPath: "inset(0 0 0% 0)" }}
                        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    >
                        <div className="flex items-center justify-between font-mono text-xs text-muted">
                            <span>Loading portrait</span>
                            <span className="tabular-nums">{pct.toString().padStart(3, "0")}</span>
                        </div>

                        <div className="overflow-hidden">
                            <motion.p
                                initial={{ y: "100%" }}
                                animate={{ y: "0%" }}
                                exit={{ y: "-40%", opacity: 0 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                className="font-wide text-[clamp(3rem,14vw,11rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-ink"
                            >
                                Aniket Rai
                            </motion.p>
                        </div>

                        <div className="h-px w-full bg-line">
                            <motion.div
                                className="h-px origin-left bg-gradient-to-r from-ember to-signal"
                                animate={{ scaleX: Math.max(0.04, progress) }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
