"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/*
  Cartoon Aniket, drawn in SVG from the hero portrait:
  swept dark hair, black rectangular glasses, beard, dark shirt, security badge.
*/

export type Mood = "idle" | "wave" | "talk" | "happy" | "curious";

type Props = {
    mood?: Mood;
    /** Speech bubble text. */
    say?: string | null;
    /** Fixed gaze direction, each axis -1..1. When omitted, the eyes follow the pointer. */
    look?: { x: number; y: number } | null;
    /** Raise the arm on the viewer's left, as if leaning on something. */
    lean?: boolean;
    className?: string;
    bubbleSide?: "left" | "right";
};

const SKIN = "#c68a5e";
const SKIN_SHADE = "#a86e47";
const HAIR = "#1c1512";
const BEARD = "#2b1f19";
const SHIRT = "#22304d";
const SHIRT_LIGHT = "#2f4270";
const PANTS = "#272c38";

export function Avatar({ mood = "idle", say = null, look = null, lean = false, className = "", bubbleSide = "right" }: Props) {
    const ref = useRef<SVGSVGElement>(null);
    const [gaze, setGaze] = useState({ x: 0, y: 0 });
    const [blink, setBlink] = useState(false);
    const reduce = useReducedMotion();

    // Eyes follow the pointer unless a fixed gaze is given.
    useEffect(() => {
        if (look) return;
        const onMove = (e: PointerEvent) => {
            const el = ref.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height * 0.28;
            const dx = e.clientX - cx;
            const dy = e.clientY - cy;
            const d = Math.max(1, Math.hypot(dx, dy));
            const k = Math.min(1, d / 260);
            setGaze({ x: (dx / d) * k, y: (dy / d) * k });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [look]);

    // Blink every few seconds.
    useEffect(() => {
        if (reduce) return;
        let t: ReturnType<typeof setTimeout>;
        const loop = () => {
            t = setTimeout(() => {
                setBlink(true);
                setTimeout(() => setBlink(false), 140);
                loop();
            }, 2600 + Math.random() * 2600);
        };
        loop();
        return () => clearTimeout(t);
    }, [reduce]);

    const g = look ?? gaze;
    const px = g.x * 3;
    const py = g.y * 2.6;
    const happy = mood === "happy";
    const eyesClosed = blink && !happy;
    const talking = mood === "talk" || mood === "wave";

    return (
        <div className={`relative select-none ${className}`}>
            <AnimatePresence>
                {say && (
                    <motion.div
                        key={say}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        className={`pointer-events-none absolute -top-3 z-20 -translate-y-full ${bubbleSide === "right" ? "left-[58%]" : "right-[58%]"}`}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.6, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: 4 }}
                            transition={{ type: "spring", stiffness: 500, damping: 26 }}
                            style={{ transformOrigin: bubbleSide === "right" ? "0% 100%" : "100% 100%" }}
                            className={`w-max max-w-[13rem] rounded-2xl bg-ink px-3.5 py-2 text-sm font-medium leading-snug text-night shadow-lg ${
                                bubbleSide === "right" ? "rounded-bl-sm" : "rounded-br-sm"
                            }`}
                            role="status"
                        >
                            {say}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.svg
                ref={ref}
                viewBox="0 0 140 220"
                className="h-full w-full overflow-visible"
                aria-hidden
                animate={happy && !reduce ? { y: [0, -16, 0, -8, 0] } : { y: 0 }}
                transition={happy ? { duration: 0.8, ease: "easeOut" } : { duration: 0.2 }}
            >
                {/* ground shadow */}
                <ellipse cx="70" cy="214" rx="34" ry="5" fill="#000" opacity="0.35" />

                {/* breathing body group */}
                <motion.g
                    animate={reduce ? undefined : { scaleY: [1, 1.012, 1] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "70px 210px" }}
                >
                    {/* legs and shoes */}
                    <rect x="53" y="166" width="14" height="42" rx="6" fill={PANTS} />
                    <rect x="73" y="166" width="14" height="42" rx="6" fill={PANTS} />
                    <ellipse cx="58" cy="209" rx="12" ry="5.5" fill="#111520" />
                    <ellipse cx="82" cy="209" rx="12" ry="5.5" fill="#111520" />

                    {/* arm, viewer's left: hangs, or raised to lean */}
                    <motion.g
                        style={{ transformOrigin: "46px 116px" }}
                        animate={{ rotate: lean ? 62 : 8 }}
                        transition={{ type: "spring", stiffness: 160, damping: 14 }}
                    >
                        <rect x="34" y="112" width="13" height="46" rx="6.5" fill={SHIRT} />
                        <circle cx="40.5" cy="160" r="7" fill={SKIN} />
                    </motion.g>

                    {/* torso */}
                    <rect x="42" y="104" width="56" height="70" rx="20" fill={SHIRT} />
                    <path d="M58 104 L70 118 L82 104 Z" fill={SHIRT_LIGHT} />
                    <path d="M63 104 L70 112 L77 104 Z" fill={SKIN} />
                    {/* badge on a lanyard */}
                    <path d="M62 106 L70 134 L78 106" stroke="#5b8cff" strokeWidth="1.6" fill="none" />
                    <rect x="62" y="132" width="16" height="20" rx="2.5" fill="#ff7a3d" />
                    <rect x="65" y="136" width="10" height="5" rx="1" fill="#0b1222" opacity="0.8" />
                    <rect x="65" y="144" width="10" height="1.6" rx="0.8" fill="#0b1222" opacity="0.6" />

                    {/* arm, viewer's right: waves */}
                    <motion.g
                        style={{ transformOrigin: "94px 116px" }}
                        animate={
                            mood === "wave" && !reduce
                                ? { rotate: [-8, -150, -120, -150, -120, -150, -8] }
                                : mood === "happy" && !reduce
                                  ? { rotate: [-8, -160, -140, -160, -8] }
                                  : { rotate: -8 }
                        }
                        transition={mood === "wave" || mood === "happy" ? { duration: 1.6, ease: "easeInOut" } : { duration: 0.3 }}
                    >
                        <rect x="93" y="112" width="13" height="46" rx="6.5" fill={SHIRT} />
                        <circle cx="99.5" cy="160" r="7" fill={SKIN} />
                    </motion.g>

                    {/* neck */}
                    <rect x="62" y="92" width="16" height="16" rx="4" fill={SKIN_SHADE} />

                    {/* head, tilts slightly toward the gaze */}
                    <motion.g
                        style={{ transformOrigin: "70px 100px" }}
                        animate={{ rotate: (mood === "curious" ? 6 : 0) + g.x * 4 }}
                        transition={{ type: "spring", stiffness: 120, damping: 12 }}
                    >
                        <ellipse cx="27" cy="64" rx="7" ry="10" fill={SKIN_SHADE} />
                        <ellipse cx="113" cy="64" rx="7" ry="10" fill={SKIN_SHADE} />
                        <ellipse cx="70" cy="60" rx="42" ry="45" fill={SKIN} />

                        {/* beard and mustache */}
                        <path d="M30 66 C32 96 52 108 70 108 C88 108 108 96 110 66 C104 86 92 96 70 96 C48 96 36 86 30 66 Z" fill={BEARD} opacity="0.92" />
                        <path d="M55 81 C61 76 79 76 85 81 C79 80.5 61 80.5 55 81 Z" fill={BEARD} stroke={BEARD} strokeWidth="3" strokeLinejoin="round" />

                        {/* mouth */}
                        {happy ? (
                            <path d="M58 86 Q70 101 82 86 Z" fill="#5c1d1d" stroke="#3a1010" strokeWidth="1" />
                        ) : talking && !reduce ? (
                            <motion.ellipse
                                cx="70"
                                cy="89"
                                rx="5"
                                fill="#5c1d1d"
                                animate={{ ry: [1.5, 4, 2, 4.5, 1.5] }}
                                transition={{ duration: 0.6, repeat: 2 }}
                            />
                        ) : (
                            <path d="M62 87.5 Q70 92.5 78 87.5" stroke="#3a1010" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                        )}

                        {/* blush when happy */}
                        {happy && (
                            <>
                                <ellipse cx="42" cy="78" rx="6" ry="3.5" fill="#ff7a3d" opacity="0.45" />
                                <ellipse cx="98" cy="78" rx="6" ry="3.5" fill="#ff7a3d" opacity="0.45" />
                            </>
                        )}

                        {/* eyes */}
                        {happy ? (
                            <>
                                <path d="M48 63 Q54 56 60 63" stroke={HAIR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
                                <path d="M80 63 Q86 56 92 63" stroke={HAIR} strokeWidth="2.6" fill="none" strokeLinecap="round" />
                            </>
                        ) : eyesClosed ? (
                            <>
                                <path d="M48 62 L60 62" stroke={HAIR} strokeWidth="2.4" strokeLinecap="round" />
                                <path d="M80 62 L92 62" stroke={HAIR} strokeWidth="2.4" strokeLinecap="round" />
                            </>
                        ) : (
                            <>
                                <ellipse cx="54" cy="62" rx="6.5" ry="7" fill="#fff" />
                                <ellipse cx="86" cy="62" rx="6.5" ry="7" fill="#fff" />
                                <circle cx={54 + px} cy={62.5 + py} r="3.6" fill="#1a120e" />
                                <circle cx={86 + px} cy={62.5 + py} r="3.6" fill="#1a120e" />
                                <circle cx={55.3 + px} cy={61.2 + py} r="1.1" fill="#fff" />
                                <circle cx={87.3 + px} cy={61.2 + py} r="1.1" fill="#fff" />
                            </>
                        )}

                        {/* eyebrows lift when happy or curious */}
                        <motion.g animate={{ y: happy ? -3 : mood === "curious" ? -2 : 0 }}>
                            <path d="M44 47 Q54 42 63 46" stroke={HAIR} strokeWidth="3.4" fill="none" strokeLinecap="round" />
                            <path d="M77 46 Q86 42 96 47" stroke={HAIR} strokeWidth="3.4" fill="none" strokeLinecap="round" />
                        </motion.g>

                        {/* glasses */}
                        <g stroke="#0d0d0f" strokeWidth="3" fill="rgba(255,255,255,0.06)">
                            <rect x="40" y="51" width="27" height="22" rx="5" />
                            <rect x="73" y="51" width="27" height="22" rx="5" />
                        </g>
                        <path d="M67 59 Q70 56.5 73 59" stroke="#0d0d0f" strokeWidth="3" fill="none" />
                        <path d="M40 57 L30 55" stroke="#0d0d0f" strokeWidth="2.6" />
                        <path d="M100 57 L110 55" stroke="#0d0d0f" strokeWidth="2.6" />

                        {/* hair: swept up and back */}
                        <path
                            d="M27 60 C22 26 46 8 72 10 C100 11 120 28 113 60 C109 46 101 38 90 34 C84 30 76 29 68 31 C56 33 44 37 36 44 C31 49 28 54 27 60 Z"
                            fill={HAIR}
                        />
                        <path d="M48 22 C58 10 86 8 98 20 C88 16 66 15 48 22 Z" fill="#2a211c" />
                    </motion.g>
                </motion.g>

                {/* sparkles when happy */}
                <AnimatePresence>
                    {happy &&
                        !reduce &&
                        [
                            { x: 18, y: 18, c: "#ff7a3d" },
                            { x: 122, y: 12, c: "#5b8cff" },
                            { x: 132, y: 58, c: "#ff7a3d" },
                            { x: 8, y: 66, c: "#5b8cff" },
                        ].map((s, i) => (
                            <motion.path
                                key={i}
                                d={`M${s.x} ${s.y - 6} L${s.x + 1.8} ${s.y - 1.8} L${s.x + 6} ${s.y} L${s.x + 1.8} ${s.y + 1.8} L${s.x} ${s.y + 6} L${s.x - 1.8} ${s.y + 1.8} L${s.x - 6} ${s.y} L${s.x - 1.8} ${s.y - 1.8} Z`}
                                fill={s.c}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0] }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1, delay: i * 0.08 }}
                                style={{ transformOrigin: `${s.x}px ${s.y}px` }}
                            />
                        ))}
                </AnimatePresence>
            </motion.svg>
        </div>
    );
}
