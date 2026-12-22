"use client";

import { useEffect, useRef } from "react";
import { MotionValue, useReducedMotion } from "framer-motion";
import { introStore } from "@/lib/intro";

const FRAME_COUNT = 192;
const STILL_FRAME = 100;
const NIGHT = "#0b1222";

function framePath(index: number) {
    return `/sequence/frame_${index.toString().padStart(2, "0")}_delay-0.067s.webp`;
}

/** Coarse-to-fine load order: every 16th frame, then every 8th, 4th, 2nd, then the rest. */
function loadOrder(count: number) {
    const seen = new Set<number>();
    const order: number[] = [];
    for (const step of [16, 8, 4, 2, 1]) {
        for (let i = 0; i < count; i += step) {
            if (!seen.has(i)) {
                seen.add(i);
                order.push(i);
            }
        }
    }
    return order;
}

/**
 * Draws the portrait sequence, scrubbed by `progress` (0–1). Fills its positioned parent.
 *
 * Smoothness: frames are decoded off the main thread before they're used, the
 * drawn frame eases toward the scroll position instead of jumping, and the canvas
 * is only repainted when the frame actually changes.
 */
export function ScrollyCanvas({ progress }: { progress: MotionValue<number> }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d", { alpha: false });
        if (!canvas || !ctx) return;

        const count = reduceMotion ? 1 : FRAME_COUNT;
        const frames: (HTMLImageElement | null)[] = new Array(count).fill(null);
        let cancelled = false;
        let drawn = -1;
        let current = progress.get() * (count - 1);
        let raf = 0;
        let last = 0;
        let loaded = 0;

        const nearestLoaded = (i: number) => {
            if (frames[i]) return i;
            for (let d = 1; d < count; d++) {
                if (i - d >= 0 && frames[i - d]) return i - d;
                if (i + d < count && frames[i + d]) return i + d;
            }
            return -1;
        };

        const paint = (i: number) => {
            const img = frames[i];
            if (!img) return;
            const ratio = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
            const w = img.naturalWidth * ratio;
            const h = img.naturalHeight * ratio;
            ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
            drawn = i;
        };

        const tick = (now: number) => {
            const dt = last ? Math.min(64, now - last) : 16.7;
            last = now;
            const target = progress.get() * (count - 1);
            // Frame-rate independent easing toward the scroll position.
            const k = 1 - Math.pow(1 - 0.28, dt / 16.7);
            current += (target - current) * k;
            if (Math.abs(target - current) < 0.05) current = target;

            const want = nearestLoaded(Math.round(current));
            if (want !== -1 && want !== drawn) paint(want);

            if (current !== target) {
                raf = requestAnimationFrame(tick);
            } else {
                raf = 0;
                last = 0;
            }
        };

        const wake = () => {
            if (!raf) raf = requestAnimationFrame(tick);
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
            canvas.width = Math.round(canvas.clientWidth * dpr);
            canvas.height = Math.round(canvas.clientHeight * dpr);
            ctx.fillStyle = NIGHT;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingQuality = "high";
            drawn = -1;
            wake();
        };

        // Load with a small pool so the first frames arrive fast and the network isn't flooded.
        const queue = reduceMotion ? [0] : loadOrder(count);
        const loadNext = (): Promise<void> => {
            const i = queue.shift();
            if (i === undefined || cancelled) return Promise.resolve();
            const img = new Image();
            img.decoding = "async";
            img.src = framePath(reduceMotion ? STILL_FRAME : i);
            return img
                .decode()
                .then(
                    () => {
                        if (cancelled) return;
                        frames[i] = img;
                        loaded++;
                        introStore.setProgress(Math.min(1, loaded / (reduceMotion ? 1 : 24)));
                        wake();
                    },
                    () => {}
                )
                .then(loadNext);
        };
        for (let n = 0; n < 6; n++) loadNext();

        resize();
        const unsubscribe = progress.on("change", wake);
        window.addEventListener("resize", resize);
        return () => {
            cancelled = true;
            unsubscribe();
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(raf);
        };
    }, [reduceMotion, progress]);

    return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
