import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { Seo, Img, Icon, Lines, Fade, Label, Marquee, Container, Btn, WhatsAppIcon } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { hairServices } from "../data/services";
import { whatsappUrl } from "../data/siteConfig";
import { img } from "../data/images";

// Distance from the top of the page where the service menu sticks. Match your navbar height.

const NAV_TOP = "top-[88px] sm:top-[100px]";

const steps = [
    ["Consult", "We listen to your goals and hair history."],
    ["Analyse", "Hair and scalp are checked before any product is chosen."],
    ["Treat", "Your service is carried out with premium, safe formulas."],
    ["Style and care", "A finishing style and a simple home-care routine."],
];

const marquee = ["Hair cut and styling", "Coloring and highlights", "Straightening", "Smoothening", "Hair fall treatment", "Hair spa", "Volumizing and texturizing"];
const strip = [img.hair1, img.hair3, img.hair5, img.hair4, img.hair2];

/* ───────── Sticky service menu that follows your scroll ───────── */

function ServiceNav({ active }) {
    const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <div className={`sticky ${NAV_TOP} z-30 border-b border-ink/10 bg-white/85 backdrop-blur-md margin-top-50`}>
            <Container>
                <nav aria-label="Hair services" className="no-scrollbar flex gap-1 overflow-x-auto py-3 pl-0 sm:pl-6 lg:pl-10">
                    {hairServices.map((s) => (
                        <button
                            key={s.id}
                            type="button"
                            onClick={() => go(s.id)}
                            aria-current={active === s.id}
                            className={`relative shrink-0 rounded-full px-5 py-2 text-xs font-medium transition-colors duration-300 ${active === s.id ? "text-white" : "text-ink/60 hover:text-ink"}`}
                        >
                            {active === s.id && (
                                <motion.span layoutId="svc-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full bg-ink" />
                            )}
                            {s.title}
                        </button>
                    ))}
                </nav>
            </Container>
        </div>
    );
}

/* ───────── Process: line draws as you scroll ───────── */

function Process() {
    const ref = useRef(null);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 75%", "end 70%"] });

    return (
        <section className="relative overflow-hidden bg-night py-24 text-white md:py-36">
            <div className="spin-slow pointer-events-none absolute -right-48 -top-48 h-[520px] w-[520px] rounded-full border border-dashed border-white/10" />
            <Container className="relative">
                <Label light>Our process</Label>
                <Lines lines={["Care that starts with", "understanding your hair."]} className="mb-20 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl" />

                <ol ref={ref} className="relative grid gap-14 md:grid-cols-4 md:gap-8">
                    <span className="absolute inset-y-0 left-0 w-px bg-white/15 md:hidden" />
                    <motion.span style={{ scaleY: p }} className="absolute inset-y-0 left-0 w-px origin-top bg-champagne md:hidden" />
                    <span className="absolute inset-x-0 top-0 hidden h-px bg-white/15 md:block" />
                    <motion.span style={{ scaleX: p }} className="absolute inset-x-0 top-0 hidden h-px origin-left bg-champagne md:block" />

                    {steps.map(([t, d], i) => (
                        <Fade as="li" key={t} delay={i * 0.12} className="relative pl-9 md:pl-0 md:pt-12">
                            <span className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-champagne md:top-0 md:translate-x-0 md:-translate-y-1/2" />
                            <span className="font-display text-7xl text-outline text-champagne">{i + 1}</span>
                            <h3 className="mt-3 text-2xl">{t}</h3>
                            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/60">{d}</p>
                        </Fade>
                    ))}
                </ol>
            </Container>
        </section>
    );
}

/* ───────── Image strip that drifts sideways on scroll ───────── */

function Strip() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const x = useTransform(scrollYProgress, [0, 1], ["6%", "-22%"]);

    return (
        <section ref={ref} className="overflow-hidden bg-[#f7f6f3] py-24 md:py-32">
            <Container className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                    <Label>The result</Label>
                    <Lines lines={["Hair you'll love", "to wake up to."]} className="text-4xl leading-[1.1] sm:text-5xl" />
                </div>
                <Btn to="/gallery" variant="outline" icon={<ArrowUpRight size={16} />}>See the gallery</Btn>
            </Container>

            <motion.div style={{ x }} className="flex w-max gap-4 pl-5 sm:gap-6 sm:pl-10">
                {strip.map((src, i) => (
                    <div key={i} className={`shrink-0 overflow-hidden ${i % 2 ? "mt-10" : ""}`}>
                        <Img src={src} alt="Pearl White hair result" className="aspect-[4/5] w-[62vw] sm:w-[320px] lg:w-[360px]" />
                    </div>
                ))}
            </motion.div>
        </section>
    );
}

export default function HairServices() {
    const [active, setActive] = useState(hairServices[0]?.id);

    useEffect(() => {
        const els = hairServices.map((s) => document.getElementById(s.id)).filter(Boolean);
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <>
            <Seo path="/hair-services" title="Hair Services in Alappuzha | Straightening, Smoothening, Botox & Colour | Pearl White"
                description="Professional hair straightening, smoothening, hair botox, colouring, haircut and hair spa in Alappuzha and Ernakulam at Pearl White Hair Studio." />
            <PageHero crumb="Hair services" lines={["Professional hair care,", "tailored to you."]} image={img.hair2}
                text="From sleek straightening to rich colour and deep repair, every service starts with a proper consultation." />

            <ServiceNav active={active} />

            <section className="py-20 md:py-32">
                <Container className="space-y-28 md:space-y-44">
                    {hairServices.map((s, i) => (
                        <article key={s.id} id={s.id} className="relative grid scroll-mt-40 items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">

                            {/* faint oversized title behind the content */}
                            <span className={`pointer-events-none absolute -top-10 hidden select-none font-display text-[clamp(5rem,12vw,11rem)] leading-none tracking-[-0.06em] text-ink/[0.035] lg:block ${i % 2 ? "left-0" : "right-0"}`}>
                                {s.title}
                            </span>

                            <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                                <Img
                                    src={s.img}
                                    alt={s.title}
                                    parallax
                                    className={`aspect-[4/5] w-full ${i % 2 ? "rounded-t-[10rem] rounded-b-[2rem]" : "rounded-b-[10rem] rounded-t-[2rem]"}`}
                                />
                                <div className={`absolute top-8 grid h-20 w-20 place-items-center rounded-full bg-white text-champagne shadow-xl sm:h-24 sm:w-24 ${i % 2 ? "-left-3 sm:-left-8" : "-right-3 sm:-right-8"}`}>
                                    <span className="spin-slow absolute inset-1.5 rounded-full border border-dashed border-champagne/60" />
                                    <Icon name={s.icon} size={28} />
                                </div>
                            </div>

                            <div className="relative">
                                <Lines lines={[s.title]} className="text-4xl leading-tight tracking-[-0.03em] sm:text-5xl lg:text-6xl" />
                                <Fade delay={0.15} className="mt-6 max-w-md leading-relaxed text-ink/70"><p>{s.text}</p></Fade>

                                <ul className="mt-8 grid max-w-md gap-3 sm:grid-cols-2">
                                    {s.points.map((p, k) => (
                                        <motion.li
                                            key={p}
                                            initial={{ opacity: 0, x: -14 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-40px" }}
                                            transition={{ duration: 0.5, delay: 0.1 + k * 0.08 }}
                                            className="flex items-center gap-3 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink/80 transition-colors duration-300 hover:border-champagne"
                                        >
                                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-champagne/15 text-champagne"><Check size={12} strokeWidth={2.2} /></span>
                                            {p}
                                        </motion.li>
                                    ))}
                                </ul>

                                <div className="mt-10 flex flex-wrap items-center gap-3">
                                    <Btn to="/contact" variant="outline">Book this service</Btn>
                                    <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink/70 transition hover:text-ink">
                                        <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </Container>
            </section>

            <section className="overflow-hidden bg-night py-10 text-white">
                <Marquee>
                    {marquee.map((t) => (
                        <span key={t} className="flex items-center gap-8 pr-8 font-display text-3xl sm:text-4xl">
                            {t}<Sparkles size={22} strokeWidth={1.2} className="text-champagne" />
                        </span>
                    ))}
                </Marquee>
            </section>

            <Process />
            <Strip />

            <CTA lines={["Book your", "hair appointment."]} text="Professional care, relaxing ambience and results you'll love." image={img.hair5} />
        </>
    );
}