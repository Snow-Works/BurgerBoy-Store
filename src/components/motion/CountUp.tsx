"use client"; // uses refs, effects and motion values

import { useEffect, useRef } from "react";
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "motion/react";
import { EASE_OUT } from "@/lib/motion";

interface CountUpProps {
    value: number; // the number to count up to
    suffix?: string; // e.g. "+"
}

export default function CountUp({ value, suffix = "" }: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.6 }); // true once it's on screen
    const reduceMotion = useReducedMotion();

    // A motion value is a number that can change many times a second WITHOUT re-rendering React.
    const count = useMotionValue(0);
    // useTransform turns the number into the text we show: 1234 -> "1,234"
    const display = useTransform(count, (latest) => Math.round(latest).toLocaleString("en-NG"));

    useEffect(() => {
        if (!isInView) return;

        if (reduceMotion) {
            count.set(value); // no counting: jump straight to the final number
            return;
        }

        const controls = animate(count, value, { duration: 2, ease: EASE_OUT });
        return () => controls.stop(); // cleanup if the component goes away mid-count
    }, [isInView, reduceMotion, value, count]);

    return (
        <>
            {/* Screen readers get the final number at once, not 200 changing numbers. */}
            <span className="visually-hidden">
                {value.toLocaleString("en-NG")}
                {suffix}
            </span>
            <span aria-hidden="true">
                <motion.span ref={ref}>{display}</motion.span>
                {suffix}
            </span>
        </>
    );
}