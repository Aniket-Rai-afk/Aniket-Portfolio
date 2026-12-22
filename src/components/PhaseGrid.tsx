"use client";

import { motion, useReducedMotion } from "framer-motion";

/** The ten roadmap phases. When the grid scrolls in, they light up in order, like stops on a line. */
export function PhaseGrid({ phases }: { phases: string[] }) {
    const reduce = useReducedMotion();
    return (
        <motion.ol
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-5"
            initial={reduce ? false : "off"}
            whileInView="on"
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ staggerChildren: 0.11 }}
        >
            {phases.map((phase, i) => (
                <motion.li
                    key={phase}
                    className="group relative bg-night px-4 py-5 transition-colors hover:bg-panel"
                    variants={{ off: { opacity: 0.35 }, on: { opacity: 1 } }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-ember to-signal"
                        variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className="font-mono text-xs text-ember">Phase {i + 1}</span>
                    <p className="mt-1.5 text-sm font-medium leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1">{phase}</p>
                </motion.li>
            ))}
        </motion.ol>
    );
}
