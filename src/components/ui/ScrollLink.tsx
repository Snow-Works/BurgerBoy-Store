"use client"; // uses the smooth-scroll hook, so it must run in the browser

import type { MouseEvent, ReactNode } from "react";
import { useScrollToSection } from "@/hooks/useScrollToSection";

interface ScrollLinkProps {
    href: string; // e.g. "#menu"
    className?: string;
    children: ReactNode;
}

// A normal link that scrolls smoothly (with Lenis) instead of jumping.
export default function ScrollLink({ href, className, children }: ScrollLinkProps) {
    const scrollToSection = useScrollToSection();

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault(); // stop the browser's own jump
        scrollToSection(href); // does nothing if that section doesn't exist yet (e.g. Shop)
    };

    return (
        <a href={href} className={className} onClick={handleClick}>
            {children}
        </a>
    );
}

