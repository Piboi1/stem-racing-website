"use client";

import { motion } from "framer-motion";

export default function Navbar() {
    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
        >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-8 py-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] flex items-center justify-between relative overflow-hidden group">

                {/* Glass Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none rounded-full" />

                {/* Logo */}
                <div className="text-xl font-heading font-bold text-white uppercase tracking-tighter cursor-pointer z-10" onClick={() => scrollTo('hero')}>
                    Lights Out <span className="text-racing-lime">Racing</span>
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest text-gray-300 z-10">
                    <button onClick={() => scrollTo('hero')} className="hover:text-racing-lime hover:scale-105 transition-all duration-300">Home</button>
                    <button onClick={() => scrollTo('awards')} className="hover:text-racing-lime hover:scale-105 transition-all duration-300">Awards</button>
                    <button onClick={() => scrollTo('team')} className="hover:text-racing-lime hover:scale-105 transition-all duration-300">Team</button>
                    <button
                        onClick={() => scrollTo('contact')}
                        className="px-5 py-2 rounded-full border border-white/20 hover:bg-racing-lime hover:border-racing-lime hover:text-black transition-all duration-300"
                    >
                        Contact
                    </button>
                </div>

                {/* Mobile Menu Icon (Simple placeholder for now) */}
                <button className="md:hidden text-white hover:text-racing-lime z-10" onClick={() => scrollTo('contact')}>
                    Contact
                </button>
            </div>
        </motion.nav>
    );
}
