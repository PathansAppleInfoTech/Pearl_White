import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
export { default as Count } from "../components/Count";
import * as L from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export const ease = [0.22, 1, 0.36, 1];

const icons = {
    Waves: L.Waves, Droplets: L.Droplets, Sparkles: L.Sparkles, Palette: L.Palette, Scissors: L.Scissors,
    Flower2: L.Flower2, Feather: L.Feather, Sun: L.Sun, Hand: L.Hand, Leaf: L.Leaf, Gem: L.Gem,
    ShieldCheck: L.ShieldCheck, Heart: L.Heart, Award: L.Award, Users: L.Users, Star: L.Star,
    Infinity: L.Infinity, Brush: L.Brush, Wine: L.Wine, CalendarDays: L.CalendarDays, Wand2: L.Wand2,
    Smile: L.Smile, MapPin: L.MapPin, Eye: L.Eye, Target: L.Target, Camera: L.Camera, Crown: L.Crown,
};
export const Icon = ({ name, ...p }) => {
    const C = icons[name] || L.Sparkles;
    return <C strokeWidth={1.4} {...p} />;
};

export const WhatsAppIcon = (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
);

export const Seo = ({ title, description, path = "" }) => (
    <>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={siteConfig.website + path} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteConfig.website + path} />
        <meta name="twitter:card" content="summary_large_image" />
    </>
);

export function Btn({ to, href, variant = "solid", icon, children, className = "", ...rest }) {
    const base = "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-500 ";
    const styles = {
        solid: "bg-ink text-white hover:bg-night hover:shadow-[0_12px_30px_-10px_rgba(37,40,44,.6)]",
        light: "bg-white text-ink hover:bg-champagne-soft",
        outline: "border border-ink/25 text-ink hover:bg-ink hover:text-white",
        glass: "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-ink",
    };
    const inner = (<>{icon}<span>{children}</span></>);
    const cls = base + styles[variant] + " " + className;
    if (href) return <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls} {...rest}>{inner}</a>;
    return <Link to={to} className={cls} {...rest}>{inner}</Link>;
}

/* Masked line-by-line headline reveal */
export function Lines({ lines, as = "h2", className = "", italicLast = false, delay = 0 }) {
    const M = motion[as];
    return (
        <M className={className} aria-label={lines.join(" ")}>
            {lines.map((l, i) => (
                <span key={i} aria-hidden="true" className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                    <motion.span
                        className={`block ${italicLast && i === lines.length - 1 ? "italic font-normal" : ""}`}
                        initial={{ y: "110%" }} whileInView={{ y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1.1, delay: delay + i * 0.12, ease }}>
                        {l}
                    </motion.span>
                </span>
            ))}
        </M>
    );
}

export const Fade = ({ children, delay = 0, y = 18, className = "", as = "div" }) => {
    const M = motion[as];
    return (
        <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.9, delay, ease }}>
            {children}
        </M>
    );
};

/* Image with clip reveal, optional parallax, and graceful fallback */
export function Img({ src, alt = "", className = "", imgClassName = "", parallax = false, reveal = true, eager = false, kenburns = false }) {
    const ref = useRef(null);
    const [err, setErr] = useState(false);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
    return (
        <motion.div ref={ref} className={`relative overflow-hidden bg-mist ${className}`}
            initial={reveal ? { clipPath: "inset(14% 0 0 0)", opacity: 0.2 } : false}
            whileInView={reveal ? { clipPath: "inset(0% 0 0 0)", opacity: 1 } : undefined}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.3, ease }}>
            {err ? (
                <div className="absolute inset-0 bg-gradient-to-br from-mist via-pearl to-champagne-soft" />
            ) : (
                <motion.img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
                    onError={() => setErr(true)} style={parallax ? { y, scale: 1.18 } : undefined}
                    className={`h-full w-full object-cover ${kenburns ? "kenburns" : ""} ${imgClassName}`} />
            )}
        </motion.div>
    );
}

export function Marquee({ children, reverse = false, className = "" }) {
    return (
        <div className={`marquee overflow-hidden ${className}`}>
            <div className={`marquee-track ${reverse ? "marquee-rev" : ""}`}>
                <div className="flex shrink-0 items-center">{children}</div>
                <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
            </div>
        </div>
    );
}

export const Container = ({ children, className = "" }) => (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

/* Small section label: thin rule + sentence-case text */
export const Label = ({ children, light = false }) => (
    <p className={`mb-5 flex items-center gap-3 text-sm ${light ? "text-champagne-soft" : "text-champagne"}`}>
        <span className="h-px w-8 bg-current" />{children}
    </p>
);
