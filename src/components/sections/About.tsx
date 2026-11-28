import { Check } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import { siteConfig } from "@/data/siteConfig";
import styles from "./About.module.css";

// No "use client" here: this component has no state or effects, so it is a server component.
// It can still contain client components (Reveal, CountUp, SmartImage) inside it.
export default function About() {
    const { about } = siteConfig; // destructuring: pull "about" out of the bigger object

    return (
        <section id="about" className={styles.about} aria-labelledby="about-title">
            <div className={`container ${styles.grid}`}>
                <div className={styles.copy}>
                    <Reveal>
                        <p className={styles.eyebrow}>{about.eyebrow}</p>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <h2 id="about-title" className={styles.title}>
                            {about.title}
                        </h2>
                    </Reveal>

                    {about.paragraphs.map((text, index) => (
                        <Reveal key={index} delay={0.16 + index * 0.08}>
                            <p className={styles.paragraph}>{text}</p>
                        </Reveal>
                    ))}

                    <Reveal delay={0.4}>
                        <ul className={styles.perks} role="list">
                            {about.perks.map((perk) => (
                                <li key={perk} className={styles.perk}>
                                    <span className={styles.check}>
                                        <Check size={16} strokeWidth={3} aria-hidden="true" />
                                    </span>
                                    {perk}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>

                <Reveal delay={0.15} className={styles.visual}>
                    <div className={styles.frame}>
                        <SmartImage
                            src={about.image}
                            alt="A loaded Burger Boy burger"
                            sizes="(min-width: 1024px) 40vw, 90vw"
                            className={styles.image}
                            placeholderLabel={`Missing ${about.image}`}
                        />
                    </div>
                </Reveal>
            </div>

            <div className={`container ${styles.statsWrap}`}>
                <Reveal>
                    {/* <dl> = a list of label (dt) and value (dd) pairs: the right element for stats */}
                    <dl className={styles.stats}>
                        {about.stats.map((stat) => (
                            <div key={stat.label} className={styles.stat}>
                                <dt className={styles.label}>{stat.label}</dt>
                                <dd className={styles.number}>
                                    <CountUp value={stat.value} suffix={stat.suffix} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
        </section>
    );
}