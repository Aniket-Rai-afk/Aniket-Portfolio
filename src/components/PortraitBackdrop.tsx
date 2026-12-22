"use client";

import { useScroll } from "framer-motion";
import { ScrollyCanvas } from "./ScrollyCanvas";

/** The portrait sequence, fixed behind the whole page and scrubbed by page scroll. */
export function PortraitBackdrop() {
    const { scrollYProgress } = useScroll();
    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
            <ScrollyCanvas progress={scrollYProgress} />
        </div>
    );
}
