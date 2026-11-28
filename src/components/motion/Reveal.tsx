"use client"; // uses Motion's whileInView

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { fadeIn, fadeUp } from "@/lib/motion";

interface RevealProps {
    children: ReactNode;
    delay?: number; // seconds to wait, for staggering several Reveals
    className?: string;
}

// Wrap anything in <Reveal> and it fades up the first time it scrolls into view.
export default function Reveal({ children, delay = 0, className }: RevealProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            variants={reduceMotion ? fadeIn : fadeUp} // our shared recipes from lib/motion.ts
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }} // play once, when 25% is visible
            custom={delay} // fadeUp reads this as its delay
        >
            {children}
        </motion.div>
    );
}