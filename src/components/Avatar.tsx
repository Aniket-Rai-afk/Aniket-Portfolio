"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/*
  Cartoon Aniket, drawn from the hero portrait:
  broad full face, short swept-back hair, thick straight brows, wide black
  rectangular glasses, trimmed beard along the jaw with a thin mustache,
  full lips, a small mole on his left cheek, stocky build, dark collared shirt.
  The face carries the portrait's lighting: ember from the left, blue from the right.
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

const SKIN = "#c0835a";
const SKIN_SHADE = "#9d6643";
const SKIN_DEEP = "#7f4f33";
const HAIR = "#1a1210";
const HAIR_LIGHT = "#33241d";
const BEARD = "#140d0a";
const BEARD_BASE = "#3b2820";
const LIP = "#8a4636";
const LIP_DARK = "#6b3328";
const SHIRT = "#1b2440";
const SHIRT_LIGHT = "#28355b";
const PANTS = "#23272f";
const FRAME = "#101013";

export function Avatar({ mood = "idle", say = null, look = null, lean = false, className = "", bubbleSide = "right" }: Props) {
    const ref = useRef<SVGSVGElement>(null);
    const uid = useId().replace(/:/g, "");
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
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height * 0.28);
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
                setTimeout(() => setBlink(false), 130);
                loop();
            }, 2400 + Math.random() * 2800);
        };
        loop();
        return () => clearTimeout(t);
    }, [reduce]);

    const g = look ?? gaze;
    const px = g.x * 2.2;
    const py = g.y * 1.4;
    const happy = mood === "happy";
    const talking = mood === "talk" || mood === "wave";
    const closed = blink && !happy;
    const light = `light-${uid}`;
    const faceClip = `face-${uid}`;
    const stub = `stub-${uid}`;

    return (
        <div className={`relative select-none ${className}`}>
            <AnimatePresence>
                {say && (
                    <motion.div
                        key={say}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        className={`pointer-events-none absolute -top-3 z-30 -translate-y-full ${bubbleSide === "right" ? "left-[58%]" : "right-[58%]"}`}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.6, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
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
                animate={happy && !reduce ? { y: [0, -16, 0, -7, 0] } : { y: 0 }}
                transition={happy ? { duration: 0.8, ease: "easeOut" } : { duration: 0.2 }}
            >
                <defs>
                    {/* the portrait's two-colour lighting */}
                    <linearGradient id={light} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#ff7a3d" stopOpacity="0.32" />
                        <stop offset="0.45" stopColor="#ff7a3d" stopOpacity="0" />
                        <stop offset="0.6" stopColor="#5b8cff" stopOpacity="0" />
                        <stop offset="1" stopColor="#5b8cff" stopOpacity="0.38" />
                    </linearGradient>
                    <pattern id={stub} width="2.6" height="2.6" patternUnits="userSpaceOnUse">
                        <circle cx="0.8" cy="0.8" r="0.62" fill={BEARD} />
                        <circle cx="2.1" cy="2" r="0.5" fill={BEARD} />
                    </pattern>
                    <clipPath id={faceClip}>
                        <path d="M30 50 C30 25 48 13 70 13 C92 13 110 25 110 50 L110 70 C110 94 93 112 70 112 C47 112 30 94 30 70 Z" />
                    </clipPath>
                </defs>

                {/* ground shadow */}
                <ellipse cx="70" cy="214" rx="38" ry="5" fill="#000" opacity="0.35" />

                {/* breathing */}
                <motion.g
                    animate={reduce ? undefined : { scaleY: [1, 1.012, 1] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "70px 210px" }}
                >
                    {/* legs and shoes */}
                    <rect x="51" y="166" width="17" height="42" rx="7" fill={PANTS} />
                    <rect x="72" y="166" width="17" height="42" rx="7" fill={PANTS} />
                    <ellipse cx="57" cy="209" rx="13" ry="5.5" fill="#0d1018" />
                    <ellipse cx="83" cy="209" rx="13" ry="5.5" fill="#0d1018" />

                    {/* arm, viewer's left */}
                    <motion.g
                        style={{ transformOrigin: "42px 118px" }}
                        animate={{ rotate: lean ? 64 : 9 }}
                        transition={{ type: "spring", stiffness: 160, damping: 14 }}
                    >
                        <rect x="29" y="113" width="16" height="48" rx="8" fill={SHIRT} />
                        <rect x="29" y="148" width="16" height="6" rx="2" fill={SHIRT_LIGHT} />
                        <circle cx="37" cy="163" r="7.5" fill={SKIN} />
                    </motion.g>

                    {/* torso: stocky, dark collared shirt */}
                    <path d="M36 128 C36 112 46 104 60 103 L80 103 C94 104 104 112 104 128 L104 168 C104 174 100 176 94 176 L46 176 C40 176 36 174 36 168 Z" fill={SHIRT} />
                    <path d="M70 110 L70 176" stroke="#121a30" strokeWidth="1.4" />
                    {[124, 140, 156].map((y) => (
                        <circle key={y} cx="70" cy={y} r="1.5" fill="#3b4a73" />
                    ))}
                    {/* collar */}
                    <path d="M55 102 L67 117 L70 108 Z" fill={SHIRT_LIGHT} />
                    <path d="M85 102 L73 117 L70 108 Z" fill={SHIRT_LIGHT} />

                    {/* arm, viewer's right: waves */}
                    <motion.g
                        style={{ transformOrigin: "98px 118px" }}
                        animate={
                            mood === "wave" && !reduce
                                ? { rotate: [-9, -150, -122, -150, -122, -150, -9] }
                                : happy && !reduce
                                  ? { rotate: [-9, -160, -138, -160, -9] }
                                  : { rotate: -9 }
                        }
                        transition={mood === "wave" || happy ? { duration: 1.6, ease: "easeInOut" } : { duration: 0.3 }}
                    >
                        <rect x="95" y="113" width="16" height="48" rx="8" fill={SHIRT} />
                        <rect x="95" y="148" width="16" height="6" rx="2" fill={SHIRT_LIGHT} />
                        <circle cx="103" cy="163" r="7.5" fill={SKIN} />
                    </motion.g>

                    {/* thick neck */}
                    <rect x="55" y="94" width="30" height="16" rx="6" fill={SKIN_SHADE} />

                    {/* head */}
                    <motion.g
                        style={{ transformOrigin: "70px 104px" }}
                        animate={{ rotate: (mood === "curious" ? 6 : 0) + g.x * 4 }}
                        transition={{ type: "spring", stiffness: 120, damping: 12 }}
                    >
                        {/* ears */}
                        <ellipse cx="28" cy="66" rx="6.5" ry="10" fill={SKIN_SHADE} />
                        <ellipse cx="112" cy="66" rx="6.5" ry="10" fill={SKIN_SHADE} />
                        <path d="M27 61 C25 65 26 70 28 72" stroke={SKIN_DEEP} strokeWidth="1.4" fill="none" />
                        <path d="M113 61 C115 65 114 70 112 72" stroke={SKIN_DEEP} strokeWidth="1.4" fill="none" />

                        {/* broad, full face */}
                        <path d="M30 50 C30 25 48 13 70 13 C92 13 110 25 110 50 L110 70 C110 94 93 112 70 112 C47 112 30 94 30 70 Z" fill={SKIN} />

                        <g clipPath={`url(#${faceClip})`}>
                            {/* trimmed beard along the jaw and chin, up into the cheeks */}
                            <path
                                id={`beard-${uid}`}
                                d="M28 60 C31 68 34 75 39 80 C45 85 53 87 58 88.5 C62 94.5 66 96.5 70 96.5 C74 96.5 78 94.5 82 88.5 C87 87 95 85 101 80 C106 75 109 68 112 60 L114 118 L26 118 Z"
                                fill={BEARD_BASE}
                                opacity="0.9"
                            />
                            <use href={`#beard-${uid}`} fill={`url(#${stub})`} />
                            {/* stubble edge so the beard line isn't a hard cut */}
                            <path d="M33 72 C38 80 46 85 56 87" stroke={BEARD} strokeWidth="3" strokeDasharray="1 2.2" opacity="0.6" fill="none" />
                            <path d="M107 72 C102 80 94 85 84 87" stroke={BEARD} strokeWidth="3" strokeDasharray="1 2.2" opacity="0.6" fill="none" />
                            {/* lighting wash, like the portrait */}
                            <rect x="20" y="10" width="100" height="110" fill={`url(#${light})`} />
                        </g>

                        {/* nose: broad */}
                        <path d="M68 60 C67 66 64 72 62.5 76" stroke={SKIN_DEEP} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
                        <path d="M61 77 C62 81 66 81.5 68 79.5 M79 77 C78 81 74 81.5 72 79.5" stroke={SKIN_DEEP} strokeWidth="1.8" fill="none" strokeLinecap="round" />
                        <ellipse cx="70" cy="77.5" rx="5" ry="3.2" fill={SKIN_SHADE} opacity="0.55" />

                        {/* mole on his left cheek */}
                        <circle cx="86" cy="80" r="1.2" fill="#3a241a" />

                        {/* thin mustache that joins the beard */}
                        <path d="M59.5 84.8 C64 82.6 76 82.6 80.5 84.8" stroke={BEARD_BASE} strokeWidth="2.4" fill="none" strokeLinecap="round" />
                        <path d="M59.5 84.8 C64 82.6 76 82.6 80.5 84.8" stroke={`url(#${stub})`} strokeWidth="2.4" fill="none" strokeLinecap="round" />

                        {/* lips */}
                        {happy ? (
                            <>
                                <path d="M59 87 Q70 101 81 87 Z" fill={LIP_DARK} />
                                <path d="M61.5 87.6 L78.5 87.6 L77 90.2 L63 90.2 Z" fill="#f3ede6" />
                            </>
                        ) : talking && !reduce ? (
                            <>
                                <path d="M62 87 C66 85.6 74 85.6 78 87 C74 87.8 66 87.8 62 87 Z" fill={LIP} />
                                <motion.ellipse cx="70" cy="90" rx="5.5" fill={LIP_DARK} animate={{ ry: [1.2, 3.6, 1.8, 4, 1.2] }} transition={{ duration: 0.6, repeat: 2 }} />
                            </>
                        ) : (
                            <>
                                <path d="M62 87 C66 85.6 74 85.6 78 87 C74 88 66 88 62 87 Z" fill={LIP} />
                                <path d="M63 88 C66 92.2 74 92.2 77 88 C74 88.8 66 88.8 63 88 Z" fill={LIP} />
                                <path d="M62.5 87.6 C66 88.6 74 88.6 77.5 87.6" stroke={LIP_DARK} strokeWidth="0.9" fill="none" />
                            </>
                        )}

                        {/* eyes: almond, dark brown */}
                        {happy ? (
                            <>
                                <path d="M48 63 Q54 57.5 60 63" stroke={HAIR} strokeWidth="2.4" fill="none" strokeLinecap="round" />
                                <path d="M80 63 Q86 57.5 92 63" stroke={HAIR} strokeWidth="2.4" fill="none" strokeLinecap="round" />
                            </>
                        ) : closed ? (
                            <>
                                <path d="M48 62.5 Q54 64.5 60 62.5" stroke={HAIR} strokeWidth="2" fill="none" strokeLinecap="round" />
                                <path d="M80 62.5 Q86 64.5 92 62.5" stroke={HAIR} strokeWidth="2" fill="none" strokeLinecap="round" />
                            </>
                        ) : (
                            <>
                                <path d="M47.5 62.5 C50.5 58.5 57.5 58.5 60.5 62.5 C57.5 65.6 50.5 65.6 47.5 62.5 Z" fill="#f4efe9" />
                                <path d="M79.5 62.5 C82.5 58.5 89.5 58.5 92.5 62.5 C89.5 65.6 82.5 65.6 79.5 62.5 Z" fill="#f4efe9" />
                                <circle cx={54 + px} cy={62.2 + py} r="2.9" fill="#3b2416" />
                                <circle cx={86 + px} cy={62.2 + py} r="2.9" fill="#3b2416" />
                                <circle cx={54 + px} cy={62.2 + py} r="1.5" fill="#120a06" />
                                <circle cx={86 + px} cy={62.2 + py} r="1.5" fill="#120a06" />
                                <circle cx={55 + px} cy={61.2 + py} r="0.8" fill="#fff" />
                                <circle cx={87 + px} cy={61.2 + py} r="0.8" fill="#fff" />
                                {/* upper lid line */}
                                <path d="M47.5 62.5 C50.5 58.2 57.5 58.2 60.5 62.5" stroke={HAIR} strokeWidth="1.3" fill="none" />
                                <path d="M79.5 62.5 C82.5 58.2 89.5 58.2 92.5 62.5" stroke={HAIR} strokeWidth="1.3" fill="none" />
                            </>
                        )}

                        {/* thick, fairly straight brows */}
                        <motion.g animate={{ y: happy ? -3 : mood === "curious" ? -2 : 0 }}>
                            <path d="M44 51.5 C49 48.6 56 48.4 62 50.2" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />
                            <path d="M78 50.2 C84 48.4 91 48.6 96 51.5" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />
                        </motion.g>

                        {/* wide black rectangular glasses, heavier top bar */}
                        <g fill="rgba(200,220,255,0.07)" stroke={FRAME} strokeWidth="2.2">
                            <rect x="40" y="54" width="27" height="17" rx="3.2" />
                            <rect x="73" y="54" width="27" height="17" rx="3.2" />
                        </g>
                        <path d="M40.5 54.6 L66.5 54.6 M73.5 54.6 L99.5 54.6" stroke={FRAME} strokeWidth="3.4" strokeLinecap="round" />
                        <path d="M67 58.5 C68.8 56.8 71.2 56.8 73 58.5" stroke={FRAME} strokeWidth="2.4" fill="none" />
                        <path d="M40 57 L30 58.5 M100 57 L110 58.5" stroke={FRAME} strokeWidth="2.4" strokeLinecap="round" />
                        <path d="M44 57 L49 57" stroke="#fff" strokeWidth="1" opacity="0.35" strokeLinecap="round" />
                        <path d="M77 57 L82 57" stroke="#fff" strokeWidth="1" opacity="0.35" strokeLinecap="round" />

                        {/* hair: short sides, volume on top, swept back */}
                        <path
                            d="M28 62 C22 38 28 16 46 6 C56 0 70 -3 84 0 C100 3 114 14 116 34 C117 44 115 54 112 62 L109 62 C109 48 106 40 99 35 C90 31 79 31.5 69 31 C57 30.5 46 32 39 37 C33 42 31 50 31 62 Z"
                            fill={HAIR}
                        />
                        {/* sideburns down to the beard */}
                        <path d="M28 56 L33 56 L34 70 L29.5 68 Z" fill={HAIR} />
                        <path d="M112 56 L107 56 L106 70 L110.5 68 Z" fill={HAIR} />
                        {/* swept-back texture */}
                        <path d="M40 24 C52 12 74 6 100 14 M38 31 C52 20 78 16 106 25 M50 10 C64 2 84 1 98 7" stroke={HAIR_LIGHT} strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    </motion.g>
                </motion.g>

                {/* sparkles when happy */}
                <AnimatePresence>
                    {happy &&
                        !reduce &&
                        [
                            { x: 16, y: 18, c: "#ff7a3d" },
                            { x: 124, y: 12, c: "#5b8cff" },
                            { x: 134, y: 58, c: "#ff7a3d" },
                            { x: 6, y: 66, c: "#5b8cff" },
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
