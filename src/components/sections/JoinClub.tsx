"use client"; // uses form state, effects and Motion

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import { EASE_OUT } from "@/lib/motion";
import styles from "./JoinClub.module.css";

// 1. THE SCHEMA: the rules for what is valid. Zod checks them for us.
const joinSchema = z.object({
    name: z.string().trim().max(60, "Please keep your name under 60 characters"),
    email: z
        .string()
        .trim()
        .min(1, "Please enter your email")
        .email("That doesn't look like a valid email"),
});

// 2. THE TYPE: derived FROM the schema, so rules and type can never disagree.
type JoinFormValues = z.infer<typeof joinSchema>;

export default function JoinClub() {
    const reduceMotion = useReducedMotion();
    // null = form is showing; an object = signed up (we keep the name for the greeting).
    const [joined, setJoined] = useState<{ name: string } | null>(null);

    // 3. THE FORM: react-hook-form tracks every field; zodResolver connects our rules to it.
    const {
        register, // connects an <input> to the form
        handleSubmit, // runs validation first, then calls our function only if everything is valid
        reset, // clears the form
        formState: { errors, isSubmitting },
    } = useForm<JoinFormValues>({
        resolver: zodResolver(joinSchema),
        defaultValues: { name: "", email: "" },
    });

    // 4. THE SUBMIT HANDLER: only runs when the form is valid.
    const onSubmit = async (values: JoinFormValues) => {
        // TODO(store): save values.email to the database (Supabase) here.
        // For now we only pretend to send it, for one second, so you can see the loading state.
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setJoined({ name: values.name });

        // A dynamic import: the confetti code is downloaded only now, when it's needed.
        const { default: confetti } = await import("canvas-confetti");
        confetti({
            particleCount: 140,
            spread: 85,
            startVelocity: 38,
            origin: { y: 0.65 },
            colors: ["#F5B400", "#FBFADA", "#E0472F", "#7BC043"],
            disableForReducedMotion: true, // the library also respects the reduced-motion setting
        });
    };

    const handleAnother = () => {
        reset();
        setJoined(null);
    };

    // Variants for swapping the form and the success message.
    const swap = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
        exit: { opacity: 0, y: reduceMotion ? 0 : -16, transition: { duration: 0.2 } },
    };

    return (
        <section id="join" className={styles.join} aria-labelledby="join-title">
            <div className="container">
                <Reveal className={styles.panel}>
                    <h2 id="join-title" className={styles.title}>
                        {siteConfig.club.title}
                    </h2>
                    <p className={styles.text}>{siteConfig.club.text}</p>

                    {/* mode="wait": the old content fades out first, then the new one fades in */}
                    <AnimatePresence mode="wait" initial={false}>
                        {joined ? (
                            <motion.div
                                key="success"
                                className={styles.success}
                                variants={swap}
                                initial="hidden"
                                animate="show"
                                exit="exit"
                                role="status" // screen readers announce this message when it appears
                            >
                                <span className={styles.successIcon}>
                                    <Check size={28} strokeWidth={3} aria-hidden="true" />
                                </span>
                                <p className={styles.successTitle}>
                                    {joined.name ? `You're in, ${joined.name}!` : "You're in the Club!"}
                                </p>
                                <p className={styles.successText}>
                                    Watch your inbox for first dibs on new burgers and secret deals.
                                </p>
                                <Button variant="outline" size="sm" onClick={handleAnother}>
                                    Sign up another email
                                </Button>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                className={styles.form}
                                variants={swap}
                                initial="hidden"
                                animate="show"
                                exit="exit"
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate // turns off the browser's own pop-ups: zod shows our messages instead
                            >
                                <div className={styles.fields}>
                                    <div className={styles.field}>
                                        <label htmlFor="join-name" className={styles.label}>
                                            Name (optional)
                                        </label>
                                        <input
                                            id="join-name"
                                            type="text"
                                            autoComplete="given-name"
                                            placeholder="Your first name"
                                            className={styles.input}
                                            aria-invalid={Boolean(errors.name)}
                                            aria-describedby={errors.name ? "join-name-error" : undefined}
                                            {...register("name")} // wires this input into the form
                                        />
                                        {errors.name && (
                                            <p id="join-name-error" className={styles.error} role="alert">
                                                {errors.name.message}
                                            </p>
                                        )}
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="join-email" className={styles.label}>
                                            Email
                                        </label>
                                        <input
                                            id="join-email"
                                            type="email"
                                            inputMode="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className={styles.input}
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={errors.email ? "join-email-error" : undefined}
                                            {...register("email")}
                                        />
                                        {errors.email && (
                                            <p id="join-email-error" className={styles.error} role="alert">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.actions}>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? "Joining..." : "Join the Club"}
                                    </Button>
                                </div>

                                <p className={styles.finePrint}>{siteConfig.club.finePrint}</p>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </Reveal>
            </div>
        </section>
    );
}