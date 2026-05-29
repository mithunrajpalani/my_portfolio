"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Code2 } from "lucide-react";

const navLinks = [
    { name: "About", href: "#hero" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Simple active section detection
            const sections = ["hero", "skills", "projects", "certificates", "contact"];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 outline-none",
                isScrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="#hero" className="flex items-center gap-2 text-2xl font-bold tracking-tighter group">
                    <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 group-hover:border-[var(--accent)]/30 group-hover:bg-[var(--accent)]/5 transition-all">
                        <Code2 size={24} className="text-[var(--accent)]" />
                    </div>
                    <div>
                        <span className="text-[var(--accent)]">{portfolioConfig.initials}</span>
                        <span>.</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-8 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-[var(--accent)]",
                                activeSection === link.href.slice(1) ? "text-[var(--accent)]" : "text-white/70"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#contact"
                        className="px-5 py-2 rounded-full bg-[var(--accent)] text-white text-sm font-bold hover:opacity-90 transition-opacity"
                    >
                        Hire Me
                    </Link>
                </div>

                {/* Mobile Nav Button (Simplified) */}
                <div className="md:hidden flex items-center">
                    <div className="w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer">
                        <div className="w-full h-0.5 bg-white"></div>
                        <div className="w-2/3 h-0.5 bg-white self-end"></div>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};
