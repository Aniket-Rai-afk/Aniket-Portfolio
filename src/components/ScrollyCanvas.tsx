"use client";

import { useEffect, useRef } from "react";
import { useTransform, MotionValue, useReducedMotion } from "framer-motion";

const FRAME_COUNT = 192;
const STILL_FRAME = 100;

function framePath(index: number) {
    return `/sequence/frame_${index.toString().padStart(2, "0")}_delay-0.067s.webp`;
}

/** Draws the portrait sequence, scrubbed by `progress` (0–1). Fills its positioned parent. */
export function ScrollyCanvas({ progress }: { progress: MotionValue<number> }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reduceMotion = useReducedMotion();
    const frameIndex = useTransform(progress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        const images: HTMLImageElement[] = [];
        if (reduceMotion) {
            const img = new Image();
            img.src = framePath(STILL_FRAME);
            images.push(img);
        } else {
            for (let i = 0; i < FRAME_COUNT; i++) {
                const img = new Image();
                img.src = framePath(i);
                images.push(img);
            }
        }
        const canvas = canvasRef.current;
        if (!canvas) return;
        let raf = 0;

        const draw = () => {
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const idx = images.length === 1 ? 0 : Math.min(images.length - 1, Math.floor(frameIndex.get()));
            const img = images[idx];
            if (!img || !img.complete || img.naturalWidth === 0) {
                raf = requestAnimationFrame(draw);
                return;
            }
            const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
            const w = img.width * ratio;
            const h = img.height * ratio;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = canvas.clientWidth * dpr;
            canvas.height = canvas.clientHeight * dpr;
            draw();
        };

        resize();
        const unsubscribe = frameIndex.on("change", () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(draw);
        });
        window.addEventListener("resize", resize);
        return () => {
            unsubscribe();
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(raf);
        };
    }, [reduceMotion, frameIndex]);

    return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
