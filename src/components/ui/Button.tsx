import type { MouseEvent, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "outline";
type ButtonSize = "sm" | "md";

interface ButtonProps {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    href?: string; // if given, we render a link; otherwise a real <button>
    type?: "button" | "submit"; // NEW: "submit" lets a button send a form
    disabled?: boolean; // NEW: used while a form is sending
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    className?: string;
}

export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    type = "button",
    disabled = false,
    onClick,
    className,
}: ButtonProps) {
    const classes = [styles.button, styles[variant], styles[size], className]
        .filter(Boolean)
        .join(" ");

    if (href) {
        return (
            <a href={href} className={classes} onClick={onClick}>
                {children}
            </a>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}