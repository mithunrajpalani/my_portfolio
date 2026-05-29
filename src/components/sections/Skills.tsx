"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio.config";
import { Section } from "@/components/ui/Section";
import { FloatingShape } from "./FloatingShape";
import { Code2, Smartphone, Database, Globe, Wrench, Heart } from "lucide-react";

const CategoryCard = ({
    title,
    skills,
    icon: Icon,
    index
}: {
    title: string;
    skills: string[];
    icon: any;
    index: number
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass p-8 rounded-3xl group relative overflow-hidden h-full"
        >
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} />
                </div>
                <h4 className="text-xl font-bold font-space-grotesk">{title}</h4>
            </div>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                    <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.2 + (index * 0.1) + (i * 0.05) }}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-white/80"
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>

            {/* Subtle highlight glow */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[var(--accent)] rounded-full blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        </motion.div>
    );
};

export const Skills = () => {
    return (
        <Section id="skills">
            <FloatingShape />

            <div className="text-center mb-20">
                <h2 className="text-[var(--accent)] font-bold mb-4 tracking-widest uppercase text-sm">
                    My Expertise
                </h2>
                <h3 className="text-5xl md:text-6xl font-bold font-space-grotesk mb-6">
                    Skills & Technologies
                </h3>
                <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed text-balance">
                    A comprehensive overview of my technical stack and professional skills across multiple disciplines.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <CategoryCard
                    title="Programming"
                    skills={portfolioConfig.skills.programming}
                    icon={Code2}
                    index={0}
                />
                <CategoryCard
                    title="Web Development"
                    skills={portfolioConfig.skills.mobile}
                    icon={Smartphone}
                    index={1}
                />
                <CategoryCard
                    title="Database"
                    skills={portfolioConfig.skills.database}
                    icon={Database}
                    index={2}
                />
                <CategoryCard
                    title="Core CS"
                    skills={portfolioConfig.skills.coreCS}
                    icon={Globe}
                    index={3}
                />
                <CategoryCard
                    title="Tools"
                    skills={portfolioConfig.skills.tools}
                    icon={Wrench}
                    index={4}
                />
                <CategoryCard
                    title="Soft Skills"
                    skills={portfolioConfig.skills.softSkills}
                    icon={Heart}
                    index={5}
                />
            </div>
        </Section>
    );
};
