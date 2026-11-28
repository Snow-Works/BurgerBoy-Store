import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import ScrollLink from "@/components/ui/ScrollLink";
import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";
import styles from "./Footer.module.css";

// A server component: no state, no effects, so no JavaScript is sent for the footer itself.
export default function Footer() {
    const year = new Date().getFullYear();
    const { contact, hours, socials } = siteConfig;
    // "+234 000 000 0000" -> "+2340000000000", which is what a tel: link needs
    const phoneLink = `tel:${contact.phone.replace(/\s/g, "")}`;

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.top}`}>
                {/* Brand */}
                <div className={styles.brand}>
                    <p className={styles.logo}>{siteConfig.name}</p>
                    <p className={styles.tagline}>{siteConfig.tagline}</p>

                    <ul className={styles.socials} role="list">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    className={styles.social}
                                    target="_blank"
                                    rel="noopener noreferrer" // security: the new page can't control this one
                                >
                                    {social.label}
                                    <span className="visually-hidden"> (opens in a new tab)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick links */}
                <nav aria-label="Footer">
                    <h2 className={styles.heading}>Explore</h2>
                    <ul className={styles.list} role="list">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <ScrollLink href={link.href} className={styles.link}>
                                    {link.label}
                                </ScrollLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Contact */}
                <div>
                    <h2 className={styles.heading}>Visit us</h2>
                    {/* <address> is the correct element for contact details */}
                    <address className={styles.address}>
                        <p className={styles.item}>
                            <MapPin size={18} className={styles.icon} aria-hidden="true" />
                            {contact.address}
                        </p>
                        <p className={styles.item}>
                            <Phone size={18} className={styles.icon} aria-hidden="true" />
                            <a href={phoneLink} className={styles.link}>
                                {contact.phone}
                            </a>
                        </p>
                        <p className={styles.item}>
                            <Mail size={18} className={styles.icon} aria-hidden="true" />
                            <a href={`mailto:${contact.email}`} className={styles.link}>
                                {contact.email}
                            </a>
                        </p>
                    </address>
                </div>

                {/* Opening hours */}
                <div>
                    <h2 className={styles.heading}>Opening hours</h2>
                    <ul className={styles.list} role="list">
                        {hours.map((row) => (
                            <li key={row.days} className={styles.hours}>
                                <Clock size={18} className={styles.icon} aria-hidden="true" />
                                <span className={styles.days}>{row.days}</span>
                                <span>{row.time}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className={`container ${styles.bottom}`}>
                <p>
                    &copy; {year} {siteConfig.name}. All rights reserved.
                </p>
                <ScrollLink href="#home" className={styles.toTop}>
                    Back to top
                    <ArrowUp size={16} aria-hidden="true" />
                </ScrollLink>
            </div>
        </footer>
    );
}