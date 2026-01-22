"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import { useImagePreloader } from "./hooks/useImagePreloader";
import { clsx } from "clsx";

const FRAME_COUNT = 112;

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const { images, progress, loaded } = useImagePreloader(FRAME_COUNT);

    // Map scroll (0-1) to frame index (0-111)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Transforms for "Professional Motorsport Reveal" feel
    const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);
    const opacity = useTransform(scrollYProgress, [0.95, 1], [1, 0]); // Fade out at end

    // Text Overlay Opacities
    const text1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.25], [0, 1, 0]);
    const text2Opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.55], [0, 1, 0]);
    const text3Opacity = useTransform(scrollYProgress, [0.6, 0.8, 0.85], [0, 1, 0]);
    const titleOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

    useEffect(() => {
        const render = () => {
            const canvas = canvasRef.current;
            if (!canvas || images.length === 0) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            // Current frame index
            const idx = Math.min(
                FRAME_COUNT - 1,
                Math.max(0, Math.floor(frameIndex.get()))
            );

            const img = images[idx];
            if (!img) return;

            // Responsive Canvas Sizing
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Draw Image (Cover)
            const scaleVal = scale.get();
            const w = canvas.width;
            const h = canvas.height;
            const aspect = img.width / img.height;
            const canvasAspect = w / h;

            let drawW, drawH, offsetX, offsetY;

            if (canvasAspect > aspect) {
                drawW = w * scaleVal;
                drawH = (w / aspect) * scaleVal;
                offsetX = (w - drawW) / 2;
                offsetY = (h - drawH) / 2;
            } else {
                drawH = h * scaleVal;
                drawW = (h * aspect) * scaleVal;
                offsetX = (w - drawW) / 2;
                offsetY = (h - drawH) / 2;
            }

            ctx.clearRect(0, 0, w, h);

            // Act 1: Blueprint Effect (First 33%)
            // Apply filter if in Act 1
            if (idx < FRAME_COUNT * 0.33) {
                ctx.filter = "grayscale(100%) brightness(0.8) sepia(1) hue-rotate(50deg) saturate(3)";
            } else {
                ctx.filter = "none";
            }

            ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

            // Reset filter
            ctx.filter = "none";

            // Act 1 Grid Overlay
            if (idx < FRAME_COUNT * 0.33) {
                ctx.strokeStyle = "rgba(193, 255, 114, 0.2)";
                ctx.lineWidth = 1;
                const gridSize = 50;

                ctx.beginPath();
                for (let x = 0; x < w; x += gridSize) {
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, h);
                }
                for (let y = 0; y < h; y += gridSize) {
                    ctx.moveTo(0, y);
                    ctx.lineTo(w, y);
                }
                ctx.stroke();
            }

            requestAnimationFrame(render);
        };

        const unsubscribe = scrollYProgress.on("change", render);
        // Initial render
        const frameId = requestAnimationFrame(render);

        return () => {
            unsubscribe();
            cancelAnimationFrame(frameId);
        };
    }, [loaded, images, scrollYProgress, scale, frameIndex]);

    return (
        <div ref={containerRef} className="relative h-[600vh] bg-racing-black">
            {/* Preloader Overlay */}
            {!loaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-racing-lime">
                    <h1 className="text-4xl font-heading mb-4 animate-pulse">SYSTEM INITIALIZING</h1>
                    <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-racing-lime transition-all duration-100 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="mt-2 font-mono text-sm">{progress}%</p>
                </div>
            )}

            <div className={`sticky top-0 h-screen w-full overflow-hidden transition-opacity duration-1000 ${!loaded ? 'opacity-0' : 'opacity-100'}`}>
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

                {/* Overlays */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    {/* Act 1 */}
                    <motion.div style={{ opacity: text1Opacity }} className="text-center">
                        <h2 className="text-6xl md:text-8xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-racing-lime to-white uppercase tracking-tighter">
                            Engineering.<br />Precision.<br />Innovation.
                        </h2>
                    </motion.div>

                    {/* Act 2 */}
                    <motion.div style={{ opacity: text2Opacity }} className="text-center">
                        <h2 className="text-6xl md:text-8xl font-heading text-white uppercase tracking-widest drop-shadow-[0_0_15px_rgba(193,255,114,0.5)]">
                            Motorsport DNA
                        </h2>
                    </motion.div>

                    {/* Act 3 */}
                    <motion.div style={{ opacity: text3Opacity }} className="text-center">
                        <h2 className="text-6xl md:text-8xl font-heading text-racing-lime uppercase italic">
                            Built for Victory
                        </h2>
                    </motion.div>

                    {/* Title Reveal */}
                    <motion.div style={{ opacity: titleOpacity }} className="text-center mt-96">
                        <h1 className="text-[12vw] leading-none font-heading text-white font-bold uppercase tracking-tighter mix-blend-difference">
                            STEM Racing
                        </h1>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
                >
                    <span className="text-xs uppercase tracking-[0.2em]">Scroll to Initialize</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-racing-lime to-transparent" />
                </motion.div>
            </div>
        </div>
    );
}
