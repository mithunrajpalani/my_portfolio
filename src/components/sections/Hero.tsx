"use client";

import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { portfolioConfig } from "@/config/portfolio.config";
import { Section } from "@/components/ui/Section";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
    return (
        <Section id="hero" className="flex items-center min-h-screen">
            <div className="grid md:grid-cols-2 gap-12 items-center w-full relative">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-[var(--accent)] font-bold mb-4 tracking-widest uppercase text-sm">
                        Welcome to my universe
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold font-space-grotesk mb-6 leading-tight">
                        I&apos;m {portfolioConfig.name} <br />
                        <span className="text-[var(--accent)] min-h-[1.5em] block">
                            <Typewriter
                                options={{
                                    strings: portfolioConfig.roles,
                                    autoStart: true,
                                    loop: true,
                                    wrapperClassName: "typewriter-wrapper",
                                }}
                            />
                        </span>
                    </h1>
                    <p className="text-white/60 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
                        {portfolioConfig.bio}
                    </p>

                    <div className="flex flex-row gap-3 sm:gap-4 w-full">
                        <Link
                            href="#projects"
                            className="flex-1 text-center px-4 py-3 sm:px-8 sm:py-4 rounded-full bg-[var(--accent)] text-white font-bold hover:scale-105 transition-transform text-sm sm:text-base whitespace-nowrap"
                        >
                            View My Work
                        </Link>
                        <Link
                            href="#contact"
                            className="flex-1 text-center px-4 py-3 sm:px-8 sm:py-4 rounded-full border border-white/20 hover:bg-white/5 font-bold transition-all text-sm sm:text-base whitespace-nowrap"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex justify-center md:justify-end"
                >
                    <div className="relative group">
                        {/* Pulsing Accent Ring */}
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -inset-4 border-2 border-[var(--accent)] rounded-full opacity-30 shadow-[0_0_20px_var(--accent)]"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                            className="absolute -inset-8 border border-[var(--accent)] rounded-full opacity-10"
                        />

                        {/* Avatar Container */}
                        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/10 relative z-10 glass">
                            <img
                                src={portfolioConfig.avatar}
                                alt={portfolioConfig.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    // Fallback if image doesn't exist
                                    (e.target as HTMLImageElement).style.display = 'none';
                                    const parent = (e.target as HTMLImageElement).parentElement;
                                    if (parent) {
                                        const placeholder = parent.querySelector('.placeholder-initials');
                                        if (placeholder) (placeholder as HTMLElement).style.display = 'flex';
                                    }
                                }}
                            />
                            {/* Placeholder (hidden by default) */}
                            <div className="placeholder-initials w-full h-full bg-gradient-to-br from-white/10 to-white/5 hidden items-center justify-center text-6xl font-bold text-white/20">
                                {portfolioConfig.initials}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
            >
                <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
                <ChevronDown size={20} />
            </motion.div>
        </Section>
    );
};
