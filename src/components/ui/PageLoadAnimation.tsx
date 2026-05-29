"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Code2 } from "lucide-react";

export const PageLoadAnimation = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] bg-[#0a0a0f] flex items-center justify-center flex-col gap-6"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-4 text-4xl md:text-6xl font-bold font-space-grotesk tracking-tighter"
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="p-3 rounded-2xl bg-white/5 border border-white/10"
                        >
                            <Code2 size={48} className="text-[var(--accent)]" />
                        </motion.div>
                        <div>
                            <span className="text-[var(--accent)]">{portfolioConfig.initials}</span>
                            <span>.</span>
                        </div>
                    </motion.div>

                    <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="absolute inset-0 w-1/2 bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
