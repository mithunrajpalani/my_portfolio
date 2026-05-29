"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { StackCard } from "./StackCard";
import { Rocket } from "lucide-react";

export const Projects = () => {
  const [index, setIndex] = useState(0);
  const projects = portfolioConfig.projects;
  const [direction, setDirection] = useState(0);

  const nextProject = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const onDragEnd = (event: any, info: any) => {
    if (info.offset.x < -100) {
      nextProject();
    } else if (info.offset.x > 100) {
      prevProject();
    }
  };

  const getProject = (offset: number) => {
    const idx = (index + offset + projects.length) % projects.length;
    return projects[idx];
  };

  return (
    <section id="projects" className="relative w-full py-8 md:py-12 bg-transparent overflow-hidden min-h-screen flex flex-col items-center justify-center">
      {/* SECTION HEADING */}
      <div className="text-center mb-4 md:mb-6 z-10 relative">
          <h2 className="text-[var(--accent)] font-bold mb-4 tracking-widest uppercase text-sm">
              Portfolio
          </h2>
          <h3 className="text-5xl md:text-6xl font-bold font-space-grotesk mb-6 text-white">
              Projects
          </h3>
          <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed text-balance px-4">
              Explore my latest works, side projects, and open source contributions.
          </p>
      </div>

      <div className="relative w-full flex flex-col items-center gap-4 md:gap-6 z-10">
        {/* CAROUSEL TRACK */}
        <div className="relative w-full max-w-[1600px] flex items-center justify-center h-[65vh]">
          <div className="flex items-center justify-center gap-4 md:gap-20 perspective-1000 w-full">
            
            {/* PREVIOUS CARD (SIDE) */}
            <motion.div 
              key={`prev-${index}`}
              className="hidden xl:block w-[350px] opacity-30 scale-75 blur-[2px] pointer-events-none"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <StackCard {...getProject(-1)} index={-1} totalCards={projects.length} />
            </motion.div>

            {/* ACTIVE CARD (CENTER) */}
            <motion.div
              key={index}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={onDragEnd}
              className="relative z-20 w-full max-w-[750px] cursor-grab active:cursor-grabbing px-4"
              initial={{ x: direction * 200, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: direction * -200, opacity: 0, scale: 0.9 }}
              transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 26 
              }}
              whileHover={{ scale: 1.01 }}
            >
              <StackCard {...getProject(0)} index={index} totalCards={projects.length} />
            </motion.div>

            {/* NEXT CARD (SIDE) */}
            <motion.div 
              key={`next-${index}`}
              className="hidden xl:block w-[350px] opacity-30 scale-75 blur-[2px] pointer-events-none"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <StackCard {...getProject(1)} index={1} totalCards={projects.length} />
            </motion.div>
          </div>
        </div>

        {/* NAVIGATION CONTROLS - MOVED OUTSIDE FOR BETTER SPACING */}
        <div className="flex flex-col items-center gap-4 w-full mt-0 md:mt-2">
          <div className="flex items-center gap-12">
            <button 
              onClick={prevProject}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-transparent transition-all group bg-white/5"
            >
              <Rocket className="w-6 h-6 group-hover:scale-110 transition-transform -rotate-[135deg]" />
            </button>
            
            <div className="flex items-center gap-3">
              {projects.map((_, i) => (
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
              onClick={nextProject}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-transparent transition-all group bg-white/5"
            >
              <Rocket className="w-6 h-6 group-hover:scale-110 transition-transform rotate-[45deg]" />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};
