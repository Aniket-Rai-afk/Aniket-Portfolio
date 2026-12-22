"use client";

/*
  Shared motion pieces. Every one of them settles to its final state at once
  when the visitor prefers reduced motion.
*/

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
    useAnimationFrame,
} from "framer-motion";
import Lenis from "lenis";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- smooth scrolling ---------- */

/** Eased wheel scrolling (touch stays native). Anchor links glide too. */
export function SmoothScroll() {
    const reduce = useReducedMotion();
    useEffect(() => {
        if (reduce) return;
        const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 }, smoothWheel: true });
        let raf = 0;
        const loop = (t: number) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
        };
    }, [reduce]);
    return null;
}

/** Thin bar across the top showing how far down the page you are. */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
    return (
        <motion.div
            aria-hidden
            style={{ scaleX }}
            className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-ember via-ember to-signal"
        />
    );
}

/* ---------- text ---------- */

type Tag = "h1" | "h2" | "h3" | "p" | "span";

/**
 * Heading whose words rise out of a mask, one after another.
 * The full sentence stays in the DOM as plain text for search engines and screen readers.
 */
export function RevealText({
    children,
    as = "h2",
    className = "",
    id,
    delay = 0,
    stagger = 0.06,
}: {
    children: string;
    as?: Tag;
    className?: string;
    id?: string;
    delay?: number;
    stagger?: number;
}) {
    const reduce = useReducedMotion();
    const words = children.split(" ");
    const M = motion[as];
    return (
        <M
            id={id}
            className={className}
            aria-label={children}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ staggerChildren: stagger, delayChildren: delay }}
        >
            {words.map((w, i) => (
                <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
                    <motion.span
                        className="inline-block will-change-transform"
                        variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.85, ease: EASE } } }}
                    >
                        {w}
                        {i < words.length - 1 ? "\u00a0" : ""}
                    </motion.span>
                </span>
            ))}
        </M>
    );
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
    children,
    className = "",
    delay = 0,
    y = 28,
    as = "div",
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    as?: "div" | "li" | "section" | "p";
}) {
    const reduce = useReducedMotion();
    const M = motion[as];
    return (
        <M
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay }}
        >
            {children}
        </M>
    );
}

/** A hairline that draws itself from the left edge. Use in place of a border-top. */
export function DrawLine({ className = "", color = "bg-line" }: { className?: string; color?: string }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            aria-hidden
            className={`h-px origin-left ${color} ${className}`}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 1.2, ease: EASE }}
        />
    );
}

/** Counts up to `to` when it scrolls into view. */
export function Counter({ to, suffix = "", prefix = "", duration = 1.6 }: { to: number; suffix?: string; prefix?: string; duration?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    const reduce = useReducedMotion();
    const fmt = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-IN")}${suffix}`;

    useEffect(() => {
        const el = ref.current;
        if (!el || !inView) return;
        if (reduce) {
            el.textContent = fmt(to);
            return;
        }
        const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = fmt(v)) });
        return () => c.stop();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView, reduce, to]);

    return (
        <span ref={ref} className="tabular-nums">
            {fmt(reduce ? to : 0)}
        </span>
    );
}

/* ---------- interaction ---------- */

/** Pulls its child gently toward the pointer while hovered (fine pointers only). */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
    const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

    const onMove = (e: React.PointerEvent) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className={`inline-block ${className}`}>
            {children}
        </motion.div>
    );
}

/* ---------- marquee ---------- */

const wrap = (min: number, max: number, v: number) => {
    const r = max - min;
    return ((((v - min) % r) + r) % r) + min;
};

/**
 * Endless strip of words. Scrolling speeds it up and flips its direction,
 * so the strip answers the reader's own movement.
 */
export function Marquee({ items, speed = 2.2, className = "" }: { items: ReactNode[]; speed?: number; className?: string }) {
    const reduce = useReducedMotion();
    const base = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
    const skew = useTransform(velocity, [-3000, 0, 3000], [4, 0, -4]);
    const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
    const dir = useRef(-1);
    const [paused, setPaused] = useState(false);

    useAnimationFrame((_, delta) => {
        if (reduce || paused) return;
        const b = boost.get();
        if (b < -0.2) dir.current = 1;
        else if (b > 0.2) dir.current = -1;
        const move = dir.current * speed * (delta / 1000) * (1 + Math.abs(b));
        base.set(base.get() + move);
    });

    const row = (hidden: boolean) => (
        <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {items.map((it, i) => (
                <span key={i} className="flex items-center">
                    {it}
                    <svg aria-hidden viewBox="0 0 24 24" className="mx-5 h-3 w-3 shrink-0 text-ember md:mx-7 md:h-3.5 md:w-3.5">
                        <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="currentColor" />
                    </svg>
                </span>
            ))}
        </div>
    );

    return (
        <div
            className={`overflow-hidden ${className}`}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
        >
            <motion.div style={{ x, skewX: reduce ? 0 : skew }} className="flex w-max will-change-transform">
                {row(false)}
                {row(true)}
            </motion.div>
        </div>
    );
}

/* ---------- section entrance ---------- */

/**
 * The content layer rises over the hero like a sheet: it starts slightly
 * smaller with rounded top corners and settles flat as it reaches the top.
 */
export function RiseSheet({ children, className = "" }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
    const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
    const scale = useTransform(smooth, [0, 1], [0.93, 1]);
    const radius = useTransform(smooth, [0, 1], [48, 0]);
    return (
        <motion.div
            ref={ref}
            style={reduce ? undefined : { scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
            className={`origin-top overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    );
}
