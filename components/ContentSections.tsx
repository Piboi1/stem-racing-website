"use client";

import { motion } from "framer-motion";

export default function ContentSections() {
    return (
        <div className="text-white bg-racing-black relative z-10 pb-24">
            {/* About Section */}
            <section className="py-24 px-4 border-t border-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-racing-lime font-mono text-sm tracking-widest uppercase mb-4 block"
                    >
                        Who We Are
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold uppercase leading-tight"
                    >
                        We are <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Lights Out</span>.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-8 text-xl text-gray-400 font-body max-w-2xl mx-auto"
                    >
                        A six-person Developmental Class STEM Racing team based in Cary, North Carolina, brought together by a shared interest in Formula 1 and engineering.
                    </motion.p>
                </div>
            </section>

            {/* Info Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 border-y border-white/10">
                {[
                    { icon: "🏎️", title: "Design & Build", desc: "Teams design and build miniature Formula 1 cars powered by CO₂ canisters." },
                    { icon: "⚡", title: "Race", desc: "Cars compete on a 20-meter straight-line track, combining speed with precision." },
                    { icon: "🌍", title: "Global Competition", desc: "Teams from around the world compete, judged on performance and design process." }
                ].map((item, i) => (
                    <div key={i} className="p-12 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 hover:bg-white/5 transition-colors">
                        <div className="text-4xl mb-6">{item.icon}</div>
                        <h3 className="text-2xl font-heading uppercase font-bold mb-4">{item.title}</h3>
                        <p className="text-gray-400">{item.desc}</p>
                    </div>
                ))}
            </section>

            {/* Achievements */}
            <section id="awards" className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-sm font-mono text-racing-lime uppercase tracking-widest mb-12">Our Achievements</h2>
                    <div className="space-y-4">
                        {[
                            { title: "NC State Champions", category: "Developmental Class - Eastern Regional Finals", icon: "🏆" },
                            { title: "Best Verbal Presentation", category: "Developmental Class - Eastern Regional Finals", icon: "🎤" },
                            { title: "Best Team Identity", category: "Developmental Class - Eastern Regional Finals", icon: "🎨" },
                        ].map((award, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center justify-between p-8 border border-white/10 rounded overflow-hidden relative group hover:border-racing-lime/50 transition-colors"
                            >
                                <div className="absolute inset-0 bg-racing-lime/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />

                                <div className="relative z-10">
                                    <h3 className="text-3xl md:text-5xl font-heading font-bold uppercase">{award.title}</h3>
                                    <p className="text-gray-500 mt-2 font-mono group-hover:text-gray-300">{award.category}</p>
                                </div>
                                <div className="text-4xl relative z-10 grayscale group-hover:grayscale-0">{award.icon}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
