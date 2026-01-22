"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion, useTransform } from "framer-motion";
import { useImagePreloader } from "./hooks/useImagePreloader";
import dynamic from "next/dynamic";

const HeroText = dynamic(() => import("./HeroText"), { ssr: false });

const FRAME_COUNT = 112;

// Lerp helper
const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

export default function CarHeroScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const isBlueprint = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    const { images, loaded } = useImagePreloader(FRAME_COUNT);

    // Manual Animation Loop Setup
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // State for manual lerp
        let animationFrameId: number;
        let currentFrameIndex = 0;

        const render = () => {
            // 1. Calculate Target
            const progress = scrollYProgress.get(); // 0 to 1
            const targetFrameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, progress * (FRAME_COUNT - 1)));

            // 2. Lerp Current -> Target
            // t = 0.1 for smooth catch-up
            currentFrameIndex = lerp(currentFrameIndex, targetFrameIndex, 0.1);

            // 3. Draw
            const frameToDraw = Math.round(currentFrameIndex);
            const img = images[frameToDraw];

            if (img) {
                // Resize
                if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                }

                const w = canvas.width;
                const h = canvas.height;
                const imgAspect = img.width / img.height;
                const canvasAspect = w / h;

                let drawW, drawH, offsetX, offsetY;

                if (canvasAspect > imgAspect) {
                    drawW = w;
                    drawH = w / imgAspect;
                    offsetX = 0;
                    offsetY = (h - drawH) / 2;
                } else {
                    drawH = h;
                    drawW = h * imgAspect;
                    offsetX = (w - drawW) / 2;
                    offsetY = 0;
                }

                ctx.clearRect(0, 0, w, h);

                // Blueprint Filter Logic
                // We can access the motion value directly or re-calculate. 
                // Using motion value .get() is safe here inside RAF.
                const blueprintVal = isBlueprint.get();

                if (blueprintVal > 0.05) {
                    if (frameToDraw < 35) {
                        ctx.filter = `brightness(0.9) sepia(1) hue-rotate(50deg) saturate(3) opacity(${blueprintVal})`;
                        ctx.globalAlpha = 1;
                    } else {
                        ctx.filter = "none";
                    }
                } else {
                    ctx.filter = "none";
                }

                ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
                ctx.filter = "none";

                // Grid Overlay
                if (frameToDraw < 35) {
                    ctx.strokeStyle = "rgba(193, 255, 114, 0.15)";
                    ctx.lineWidth = 1;
                    const step = 80;
                    ctx.beginPath();
                    for (let x = 0; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
                    for (let y = 0; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        // Start Loop
        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [images, loaded, scrollYProgress, isBlueprint]); // Removed 'frameIndex' dep as we calculate manually

    return (
        <div id="hero" ref={containerRef} className="relative h-[600vh] bg-black">
            {/* Preloader Overlay */}
            <div className={`fixed inset-0 z-50 bg-black flex items-center justify-center text-racing-lime transition-opacity duration-1000 ${!loaded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className="text-center">
                    <div className="text-6xl font-heading font-bold animate-pulse mb-4">LOADING</div>
                    <div className="w-48 h-1 bg-gray-800 mx-auto rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-racing-lime"
                            layoutId="loader"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>

            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-0" />

                {/* Dynamically imported text overlay */}
                {loaded && <HeroText scrollYProgress={scrollYProgress} />}
            </div>
        </div>
    );
}
