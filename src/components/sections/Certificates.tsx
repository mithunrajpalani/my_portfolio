"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig, Certificate } from "@/config/portfolio.config";
import { Rocket, ArrowLeft, ArrowRight, CheckCircle2, Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const certificates = portfolioConfig.certificates || [];

// A helper component for the certificate card
const CertCard = ({ cert, onClick, isActive, isSelected }: { cert: Certificate, onClick?: () => void, isActive: boolean, isSelected: boolean }) => (
    <motion.div
        layoutId={`card-container-${cert.title}`}
        onClick={isActive ? onClick : undefined}
        className={cn(
            "group relative h-[360px] rounded-2xl w-full max-w-[480px] mx-auto",
            isActive ? "cursor-pointer" : "cursor-default"
        )}
        style={{ transformStyle: "preserve-3d" }}
    >
        <motion.div
            animate={isSelected ? { rotateY: 90, opacity: 0 } : { rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className={cn(
                "absolute inset-0 bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/[0.08] p-8 flex flex-col justify-between transition-all duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                isActive && "md:hover:-translate-y-2.5 md:hover:scale-[1.02] md:hover:border-[var(--accent)] md:hover:shadow-[0_0_0_1.5px_var(--accent),0_8px_40px_rgba(108,99,255,0.35)]"
            )}
        >
            {/* Top Row */}
            <div className="flex justify-between items-start">
                <div className="w-14 h-14 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center border border-[var(--accent)]/20 transition-colors md:group-hover:bg-[var(--accent)]/20">
                    <span className="font-bold text-[var(--accent)] text-xl">
                        {cert.issuer.charAt(0)}
                    </span>
                </div>
                <span className="text-xs font-medium px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70">
                    {cert.category}
                </span>
            </div>

            {/* Middle */}
            <div>
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2 line-clamp-2">
                    {cert.title}
                </h3>
                <p className="text-base text-white/50">
                    {cert.issuer}
                </p>
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/20">
                    <CheckCircle2 size={14} className="text-[#10B981]" />
                    <span className="text-sm font-medium text-[#10B981]">Verified</span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--accent)] font-medium transition-transform md:group-hover:translate-x-1">
                    View <ArrowRight size={16} />
                </div>
            </div>
        </motion.div>
    </motion.div>
);

export const Certificates = () => {
    const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
    const [copied, setCopied] = useState(false);
    
    // Carousel state
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextCert = () => {
        setDirection(1);
        setIndex((prev) => (prev + 1) % certificates.length);
    };

    const prevCert = () => {
        setDirection(-1);
        setIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
    };

    const onDragEnd = (event: any, info: any) => {
        if (info.offset.x < -100) {
            nextCert();
        } else if (info.offset.x > 100) {
            prevCert();
        }
    };

    const getCert = (offset: number) => {
        const idx = (index + offset + certificates.length) % certificates.length;
        return certificates[idx];
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedCert(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <section id="certificates" className="relative w-full py-8 md:py-12 bg-transparent overflow-hidden min-h-screen flex flex-col items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)]/5 rounded-full blur-[120px]"></div>
            </div>

            {/* SECTION HEADING */}
            <div className="text-center mb-4 md:mb-6 z-10 relative">
                <h2 className="text-[var(--accent)] font-bold mb-4 tracking-widest uppercase text-sm">
                    Credentials
                </h2>
                <h3 className="text-5xl md:text-6xl font-bold font-space-grotesk mb-6 text-white">
                    Certificates
                </h3>
                <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed text-balance px-4">
                    Verified credentials from globally recognised platforms.
                </p>
            </div>

            <div className="relative w-full flex flex-col items-center gap-4 md:gap-6 z-10 mt-2">
                
                {/* CAROUSEL TRACK */}
                <div className="relative w-full max-w-[1600px] flex items-center justify-center h-[55vh]">
                    <div className="flex items-center justify-center gap-4 md:gap-20 perspective-1000 w-full">
                        
                        {/* PREVIOUS CARD (SIDE) */}
                        <motion.div 
                            key={`prev-${index}`}
                            className="hidden xl:block w-[450px] opacity-30 scale-75 blur-[2px] pointer-events-none"
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 0.3 }}
                            transition={{ duration: 0.5 }}
                        >
                            <CertCard cert={getCert(-1)} isActive={false} isSelected={false} />
                        </motion.div>

                        {/* ACTIVE CARD (CENTER) */}
                        <motion.div
                            key={index}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={onDragEnd}
                            className="relative z-20 w-full max-w-[550px] cursor-grab active:cursor-grabbing px-4"
                            initial={{ x: direction * 200, opacity: 0, scale: 0.9 }}
                            animate={{ x: 0, opacity: 1, scale: 1 }}
                            exit={{ x: direction * -200, opacity: 0, scale: 0.9 }}
                            transition={{ 
                                type: "spring", 
                                stiffness: 260, 
                                damping: 26 
                            }}
                        >
                            <CertCard 
                                cert={getCert(0)} 
                                isActive={true} 
                                isSelected={selectedCert?.title === getCert(0).title}
                                onClick={() => setSelectedCert(getCert(0))} 
                            />
                        </motion.div>

                        {/* NEXT CARD (SIDE) */}
                        <motion.div 
                            key={`next-${index}`}
                            className="hidden xl:block w-[450px] opacity-30 scale-75 blur-[2px] pointer-events-none"
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 0.3 }}
                            transition={{ duration: 0.5 }}
                        >
                            <CertCard cert={getCert(1)} isActive={false} isSelected={false} />
                        </motion.div>
                    </div>
                </div>

                {/* NAVIGATION CONTROLS */}
                <div className="flex flex-col items-center gap-4 w-full mt-4">
                    <div className="flex items-center gap-12">
                        <button 
                            onClick={prevCert}
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-transparent transition-all group bg-white/5 text-white"
                        >
                            <Rocket className="w-6 h-6 group-hover:scale-110 transition-transform -rotate-[135deg]" />
                        </button>
                        
                        <div className="flex items-center gap-3">
                            {certificates.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setDirection(i > index ? 1 : -1);
                                        setIndex(i);
                                    }}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-10 bg-[var(--accent)]' : 'w-2 bg-white/10 hover:bg-white/30'}`}
                                />
                            ))}
                        </div>

                        <button 
                            onClick={nextCert}
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-transparent transition-all group bg-white/5 text-white"
                        >
                            <Rocket className="w-6 h-6 group-hover:scale-110 transition-transform rotate-[45deg]" />
                        </button>
                    </div>
                </div>
            </div>

            {/* FULL SCREEN VIEW OVERLAY */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.3 } }}
                        className="fixed inset-0 z-[100] bg-[#0a0a0f] overflow-y-auto overflow-x-hidden"
                    >
                        {/* Back Button */}
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ delay: 0.4 }}
                            onClick={() => setSelectedCert(null)}
                            className="fixed top-6 left-6 w-12 h-12 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-white hover:bg-white/[0.15] transition-all group z-[110]"
                        >
                            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
                        </motion.button>

                        <motion.div
                            layoutId={`card-container-${selectedCert.title}`}
                            className="min-h-screen flex flex-col items-center justify-center px-6 py-24 max-w-4xl mx-auto w-full relative"
                        >
                            {/* Content appearing after layout morph */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
                                transition={{ delay: 0.2, duration: 0.4, staggerChildren: 0.08 }}
                                className="w-full flex flex-col items-center"
                            >
                                {/* Certificate Image or Preview Placeholder */}
                                <motion.div 
                                    className="w-full max-w-[780px] aspect-[1.4/1] rounded-2xl border border-[var(--accent)]/30 bg-white/[0.02] relative flex flex-col items-center justify-center p-8 mb-12 shadow-[0_0_100px_rgba(108,99,255,0.1)] overflow-hidden"
                                >
                                    {selectedCert.image && (
                                        <img 
                                            src={selectedCert.image} 
                                            alt={selectedCert.title}
                                            className="absolute inset-0 w-full h-full object-contain p-2 rounded-xl z-10"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                                const parent = (e.target as HTMLImageElement).parentElement;
                                                if (parent) {
                                                    const placeholder = parent.querySelector('.placeholder-fallback');
                                                    if (placeholder) (placeholder as HTMLElement).style.display = 'flex';
                                                }
                                            }}
                                        />
                                    )}
                                    {/* Decorative elements inside placeholder */}
                                    <div className={`placeholder-fallback absolute inset-x-8 top-8 bottom-8 border border-white/5 rounded-lg flex-col items-center justify-center p-4 text-center ${selectedCert.image ? 'hidden' : 'flex'}`}>
                                        <div className="w-20 h-20 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center border border-[var(--accent)]/20 mb-6">
                                            <span className="font-bold text-[var(--accent)] text-4xl">
                                                {selectedCert.issuer.charAt(0)}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-['Space_Grotesk'] font-bold text-white max-w-[80%] mb-2">{selectedCert.title}</h2>
                                        <p className="text-white/50 text-lg">{selectedCert.issuer}</p>
                                    </div>
                                </motion.div>

                                <div className="text-center space-y-6 w-full">
                                    <div>
                                        <div className="text-xl font-bold text-white/80 mb-2">{selectedCert.issuer}</div>
                                        <h2 className="text-3xl md:text-4xl font-['Space_Grotesk'] font-bold text-white">{selectedCert.title}</h2>
                                    </div>

                                    <p className="text-white/60 max-w-[560px] mx-auto text-lg leading-relaxed">
                                        {selectedCert.description}
                                    </p>

                                    <div className="flex flex-col items-center gap-8 pt-4">
                                        {/* Credential ID */}
                                        <div className="relative group cursor-pointer" onClick={() => handleCopy(selectedCert.credentialId)}>
                                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                                <span className="text-sm text-white/40">Credential ID:</span>
                                                <span className="font-mono text-sm text-white/80">{selectedCert.credentialId}</span>
                                                {copied ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} className="text-white/40 group-hover:text-white/80 transition-colors" />}
                                            </div>
                                            <AnimatePresence>
                                                {copied && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded bg-white text-black text-xs font-bold shadow-lg"
                                                    >
                                                        Copied!
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Verify Button */}
                                        <a 
                                            href={selectedCert.verifyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-bold hover:opacity-90 hover:-translate-y-1 transition-all shadow-[0_0_20px_rgba(108,99,255,0.3)] inline-block"
                                        >
                                            Verify Certificate
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}</style>
        </section>
    );
};
