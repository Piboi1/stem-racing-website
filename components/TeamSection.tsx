"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type TeamMember = {
    id: string;
    name: string;
    role: string;
    bio: string;
    image: string;
};

export default function TeamSection({ members }: { members: TeamMember[] }) {
    return (
        <section id="team" className="py-24 px-4 bg-racing-black text-white relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-l-4 border-racing-lime pl-6"
                >
                    <h2 className="text-5xl md:text-7xl font-heading font-bold uppercase tracking-tighter">
                        The Team
                    </h2>
                    <p className="text-gray-400 font-mono mt-2">Meet the minds behind Lights Out</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {members.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-[#0a0a0a] border border-white/10 hover:border-racing-lime/50 transition-colors duration-300 overflow-hidden"
                        >
                            <div className="aspect-[4/5] relative grayscale group-hover:grayscale-0 transition-all duration-500">
                                {member.image ? (
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover object-center"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-900 flex items-center justify-center text-gray-700 font-mono">
                                        NO IMAGE
                                    </div>
                                )}

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                            </div>

                            <div className="absolute bottom-0 left-0 w-full p-6">
                                <p className="text-racing-lime font-mono text-xs uppercase tracking-widest mb-1">
                                    {member.role}
                                </p>
                                <h3 className="text-3xl font-heading font-bold uppercase leading-none mb-3">
                                    {member.name}
                                </h3>
                                <p className="text-gray-400 text-sm opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    {member.bio}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
