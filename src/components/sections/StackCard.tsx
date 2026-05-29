"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/config/portfolio.config";

interface StackCardProps extends Project {
  index: number;
  totalCards: number;
}

export const StackCard = ({
  title,
  category,
  description,
  image,
  demo,
  accentTitle,
  cardBg,
}: StackCardProps) => {
  return (
    <div
      className="card-item w-full flex justify-center items-start"
      style={{
        height: "auto",
        minHeight: "50vh",
      }}
    >
      <div 
        className="relative w-full max-w-[850px] aspect-[4/5] md:aspect-auto md:h-[60vh] rounded-[24px] overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 md:hover:translate-y-[-4px] hover:border-white/20 group flex flex-col"
        style={{
            backgroundColor: cardBg || "#1a1a1f",
        }}
      >
        {/* TOP LAYER - Image Area (60%) */}
        <div className="relative h-[60%] w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* BOTTOM LAYER - Info Area (40%) */}
        <div 
          className="relative flex-1 w-full flex flex-col justify-center px-8 md:px-10 py-6 backdrop-blur-xl border-t border-white/5"
          style={{
            backgroundColor: `rgba(10, 10, 15, 0.85)`,
          }}
        >
          <div className="flex-1 pr-20">
            <p className="text-[11px] md:text-[13px] text-white/50 uppercase tracking-widest mb-1.5 font-medium">
              {category}
            </p>
            <div className="flex items-center gap-3 mb-2">
              <h3 
                className="text-2xl md:text-4xl font-bold font-space-grotesk leading-tight"
                style={{ color: accentTitle || "#ffffff" }}
              >
                {title}
              </h3>
              {/* Live Indicator */}
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </div>
            
            <p className="text-white/60 text-sm md:text-base max-w-2xl line-clamp-2 leading-relaxed">
              {description}
            </p>
          </div>

          {/* OPEN PROJECT BUTTON */}
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-6 md:right-8 bottom-6 md:bottom-8 w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-[14px] border border-white/10 hover:bg-[var(--accent)] hover:border-transparent transition-all duration-300 group/btn"
          >
            <ArrowUpRight 
              className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" 
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </div>
  );
};
