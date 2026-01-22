"use client";

import { motion, useTransform, ScrollMotionValues } from "framer-motion";

// Reusable Text Wrapper
const TextBlock = ({
    children,
    opacity,
    y,
    scale,
    className = "",
}: {
    children: React.ReactNode;
    opacity: any;
    y?: any;
    scale?: any;
    className?: string;
}) => (
    <motion.div
        style={{ opacity, y, scale }}
        className={`absolute inset-0 flex flex-col justify-center px-8 md:px-20 pointer-events-none ${className}`}
    >
        {children}
    </motion.div>
);

export default function HeroText({ scrollYProgress }: { scrollYProgress: ScrollMotionValues["scrollYProgress"] }) {
    // 1. Center: 0-15%
    const text1Op = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.2], [0, 1, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0, 0.2], [50, -50]);

    // 2. Left: 25-40% ("From concept to carbon fiber")
    const text2Op = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
    const text2Y = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    // 3. Right: 50-65% ("Precision engineering...")
    const text3Op = useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
    const text3Y = useTransform(scrollYProgress, [0.5, 0.7], [50, -50]);

    // 4. Center: 80-100% ("Built by the homies...")
    const text4Op = useTransform(scrollYProgress, [0.8, 0.85, 0.95], [0, 1, 1]);
    const text4Scale = useTransform(scrollYProgress, [0.8, 1], [0.9, 1]);

    return (
        <div className="relative z-10 w-full h-full pointer-events-none">
            {/* 1. Center */}
            <TextBlock opacity={text1Op} y={text1Y} className="items-center text-center">
                <div className="bg-black/40 backdrop-blur-sm p-8 border-t border-b border-racing-lime/50 shadow-[0_0_30px_rgba(193,255,114,0.1)]">
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tighter mb-4 drop-shadow-2xl">
                        Lights Out Racing
                    </h2>
                    <p className="text-lg md:text-xl font-body text-racing-lime tracking-[0.2em] uppercase">
                        Speed in every detail.
                    </p>
                </div>
            </TextBlock>

            {/* 2. Left */}
            <TextBlock opacity={text2Op} y={text2Y} className="items-start text-left">
                <div className="max-w-xl bg-gradient-to-r from-black/80 to-transparent p-6 rounded-l-xl border-l-4 border-racing-lime">
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600 uppercase leading-none">
                        From Concept<br />
                        <span className="text-white">To Carbon Fiber.</span>
                    </h2>
                </div>
            </TextBlock>

            {/* 3. Right */}
            <TextBlock opacity={text3Op} y={text3Y} className="items-end text-right">
                <div className="max-w-2xl bg-black/60 backdrop-blur-md p-8 rounded-lg border border-white/10 shadow-2xl">
                    <h3 className="text-racing-lime text-xl font-mono mb-2 tracking-widest uppercase">
                        Precision Engineering
                    </h3>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase mb-4 leading-none">
                        Maximum Performance.
                    </h2>
                </div>
            </TextBlock>

            {/* 4. Final */}
            <TextBlock opacity={text4Op} scale={text4Scale} className="items-center text-center justify-end pb-32">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tighter mix-blend-difference">
                    Built for speed,<br />
                    <span className="text-racing-lime drop-shadow-[0_0_10px_rgba(193,255,114,0.8)]">For the track.</span>
                </h2>
            </TextBlock>
        </div>
    );
}
