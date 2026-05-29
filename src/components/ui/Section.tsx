"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
    id: string;
    className?: string;
    children: React.ReactNode;
}

export const Section = ({ id, className, children }: SectionProps) => {
    return (
        <section
            id={id}
            className={cn(
                "md:min-h-screen flex flex-col justify-center px-6 py-16 md:py-20 relative overflow-hidden",
                className
            )}
        >
            <div className="max-w-7xl mx-auto w-full z-10">{children}</div>
        </section>
    );
};
