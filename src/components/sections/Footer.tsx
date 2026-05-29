"use client";

import React from "react";
import { portfolioConfig } from "@/config/portfolio.config";
import { Code2 } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-10 border-t border-white/5 bg-[#0a0a0f]">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2 text-white/40 text-sm">
                    <Code2 size={16} className="text-[var(--accent)]" />
                    <p>Designed & built by <span className="text-[var(--accent)]">{portfolioConfig.name}</span></p>
                </div>
                <p className="text-white/20 text-xs">
                    © {new Date().getFullYear()} All Rights Reserved
                </p>
            </div>
        </footer>
    );
};
