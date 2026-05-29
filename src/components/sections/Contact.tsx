"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Section } from "@/components/ui/Section";
import { Mail, Send, FileText, Phone } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.76c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

export const Contact = () => {
    const [result, setResult] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showResumeOptions, setShowResumeOptions] = useState(false);

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        setResult("Sending message...");

        const formData = new FormData(event.currentTarget);

        // Your Web3Forms Access Key
        formData.append("access_key", "0090b779-1dc2-44d0-9cd4-3b6f8e87a528");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setIsSuccess(true);
                setResult("Message sent successfully! I'll get back to you soon.");
                (event.target as HTMLFormElement).reset();
            } else {
                console.log("Error", data);
                setResult(data.message || "Failed to send message. Please try again.");
                setIsSuccess(false);
            }
        } catch (error) {
            console.log("Error", error);
            setResult("An error occurred. Please try again later.");
            setIsSuccess(false);
        } finally {
            setIsSubmitting(false);
            // Hide message after 5 seconds if success
            if (isSuccess) {
                setTimeout(() => {
                    setIsSuccess(false);
                    setResult("");
                }, 5000);
            }
        }
    };

    return (
        <Section id="contact">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-[var(--accent)] font-bold mb-2 tracking-widest uppercase text-sm">
                        Get In Touch
                    </h2>
                    <h3 className="text-5xl md:text-6xl font-bold font-space-grotesk mb-8">
                        Let&apos;s Create Something Amazing
                    </h3>
                    <p className="text-white/60 text-lg mb-12 max-w-md">
                        I&apos;m currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <a
                            href={portfolioConfig.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/70 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:-translate-y-1"
                            title="GitHub"
                        >
                            <GithubIcon size={24} />
                        </a>
                        <a
                            href={portfolioConfig.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/70 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:-translate-y-1"
                            title="LinkedIn"
                        >
                            <LinkedinIcon size={24} />
                        </a>
                        <a
                            href={`mailto:${portfolioConfig.social.email}`}
                            className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/70 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:-translate-y-1"
                            title="Email"
                        >
                            <Mail size={24} />
                        </a>
                        
                        {/* Resume Dropdown */}
                        <div 
                            className="relative"
                            onBlur={(e) => {
                                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                                    setShowResumeOptions(false);
                                }
                            }}
                        >
                            <button
                                onClick={() => setShowResumeOptions(!showResumeOptions)}
                                className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/70 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:-translate-y-1"
                                title="Resume"
                            >
                                <FileText size={24} />
                            </button>
                            <AnimatePresence>
                                {showResumeOptions && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-40 glass rounded-xl overflow-hidden flex flex-col z-50 border border-white/10"
                                    >
                                        <a
                                            href="/resume.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setShowResumeOptions(false)}
                                            className="px-4 py-3 text-sm text-center text-white/70 hover:text-white hover:bg-[var(--accent)] transition-colors border-b border-white/5"
                                        >
                                            View
                                        </a>
                                        <a
                                            href="/resume.pdf"
                                            download="Mithun_Raj_Resume.pdf"
                                            onClick={() => setShowResumeOptions(false)}
                                            className="px-4 py-3 text-sm text-center text-white/70 hover:text-white hover:bg-[var(--accent)] transition-colors"
                                        >
                                            Download
                                        </a>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Mobile Phone Link */}
                        <a
                            href={`tel:${portfolioConfig.social.mobile || ""}`}
                            className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/70 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:-translate-y-1"
                            title="Mobile"
                        >
                            <Phone size={24} />
                        </a>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass p-10 rounded-3xl relative"
                >
                    <form onSubmit={onSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-white/40 ml-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="John Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-[var(--accent)] transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-white/40 ml-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="john@example.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-[var(--accent)] transition-colors invalid:border-white/10 focus:invalid:border-[var(--accent)]"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-white/40 ml-1">Message</label>
                            <textarea
                                name="message"
                                required
                                rows={4}
                                placeholder="Tell me about your project..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                            ></textarea>
                        </div>

                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-4 rounded-xl text-sm font-medium ${isSuccess ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                                    }`}
                            >
                                {result}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full bg-[var(--accent)] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all ${isSubmitting ? "opacity-70 cursor-not-allowed scale-[0.98]" : "hover:scale-[1.02]"
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                    />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send size={18} /> Send Message
                                </>
                            )}
                        </button>
                    </form>

                    {/* Decorative Torus Shape (Placeholder for Three.js effect) */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-[var(--accent)] rounded-full blur-[80px] opacity-20" />
                </motion.div>
            </div>
        </Section>
    );
};
