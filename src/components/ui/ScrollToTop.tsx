"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket } from "lucide-react";

export const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isLaunching, setIsLaunching] = useState(false);

    // Show button when page is scrolled up to given distance
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        setIsLaunching(true);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

        // Reset launching state after animation completes
        setTimeout(() => {
            setIsLaunching(false);
        }, 1000);
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <AnimatePresence>
            {(isVisible || isLaunching) && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={isLaunching ? {
                        y: -1000,
                        opacity: 0,
                        scale: 1.5,
                        rotateX: 45,
                        rotateZ: 45,
                        transition: { duration: 1, ease: "easeIn" }
                    } : {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.5,
                        y: isLaunching ? -1000 : 20,
                        transition: { duration: 0.5 }
                    }}
                    whileHover={!isLaunching ? {
                        scale: 1.1,
                        y: -10,
                        transition: { duration: 0.2 }
                    } : {}}
                    whileTap={!isLaunching ? { scale: 0.9 } : {}}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-50 p-4 bg-[var(--accent)] text-white rounded-full shadow-[0_0_20px_rgba(108,99,255,0.4)] hover:shadow-[0_0_30px_rgba(108,99,255,0.6)] group transition-all duration-300"
                    style={{ perspective: "1000px" }}
                    aria-label="Scroll to top"
                >
                    <Rocket className={`w-6 h-6 transform -rotate-45 ${!isLaunching && "group-hover:animate-pulse"}`} />

                    {/* Rocket Flame Effect */}
                    <motion.div
                        className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-4 bg-orange-500 rounded-full blur-sm ${isLaunching || "opacity-0 group-hover:opacity-100"}`}
                        animate={isLaunching ? {
                            height: [10, 30, 10],
                            opacity: [0.8, 1, 0.8],
                            width: [4, 8, 4]
                        } : {
                            height: [4, 8, 4],
                            opacity: [0.6, 1, 0.6]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 0.1
                        }}
                    />
                </motion.button>
            )}
        </AnimatePresence>
    );
};
