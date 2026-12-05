import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
    CalendarDays, Star, Users, Leaf, ShieldCheck, Heart, Sparkles, ArrowUpRight, ArrowLeft, ArrowRight,
    Plus, MessageCircle, SlidersHorizontal, Scissors, MapPin,
} from "lucide-react";
import { Seo, Btn, Img, Lines, Fade, Label, Marquee, Container, WhatsAppIcon, ease } from "../lib/ui";
import CTA from "../components/CTA";
import { img } from "../data/images";
import { branches, whatsappUrl } from "../data/siteConfig";
import { testimonials } from "../data/services";

/* ───────── helpers ───────── */

const H2 = "text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl";

const Head = ({ label, lines, light, className = "" }) => (
    <div className={className}>
        <Label light={light}>{label}</Label>
        <Lines lines={lines} className={H2} />
    </div>
);

function Counter({ to, suffix = "" }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const [n, setN] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const c = animate(0, to, { duration: 2.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
        return () => c.stop();
    }, [inView, to]);
    return <span ref={ref}>{n}{suffix}</span>;
}

/* ───────── HERO (unchanged) ───────── */

const trust = [[Users, "Expert professionals"], [Leaf, "Premium products"], [ShieldCheck, "Hygienic and safe"], [Heart, "Personalised care"]];

function Hero() {
    return (
        <section className="relative isolate flex min-h-[720px] h-[100svh] max-h-[1000px] items-end overflow-hidden bg-[#252525] sm:min-h-[760px]">
            <motion.img
                src="/assets/images/hero.png"
                alt="Pearl White Hair Studio"
                loading="eager"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease }}
                className="absolute inset-0 -z-30 h-full w-full object-cover object-[65%_center] sm:object-center"
            />
            <div className="absolute inset-0 -z-20 bg-black/10" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/30 to-transparent sm:from-black/55 sm:via-black/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

            <Container className="relative pb-8 pt-32 sm:pb-12 lg:pb-14">
                <div className="max-w-2xl">
                    <Fade y={15}>
                        <div className="mb-5 flex items-center gap-3 sm:mb-7">
                            <span className="h-px w-8 bg-white/70" />
                            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-white/90 sm:text-[10px]">
                                Beauty & Beyond · Alappuzha
                            </p>
                        </div>
                    </Fade>

                    <Lines
                        as="h1"
                        italicLast
                        delay={0.15}
                        lines={["Your Beauty.", "Your Signature."]}
                        className="max-w-2xl text-[2.8rem] leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[5.2rem]"
                    />

                    <Fade delay={0.55} y={18}>
                        <p className="mt-5 max-w-md text-[12px] leading-[1.8] text-white/85 sm:mt-6 sm:text-sm sm:leading-7">
                            Beautiful hair, radiant skin and flawless makeup. Experience personalised beauty care with a team that understands you.
                        </p>
                    </Fade>

                    <Fade delay={0.75} y={18}>
                        <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                            <Btn to="/contact" variant="light" icon={<CalendarDays size={15} />} className="px-5 py-3 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs">
                                Book Appointment
                            </Btn>
                            <Btn href={whatsappUrl()} variant="glass" icon={<WhatsAppIcon className="h-4 w-4" />} className="px-5 py-3 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs">
                                WhatsApp Enquiry
                            </Btn>
                        </div>
                    </Fade>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1, ease }}
                    className="mt-12 border-t border-white/25 pt-5 sm:mt-16 sm:pt-7"
                >
                    <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4 md:gap-6">
                        {trust.map(([I, title], index) => (
                            <div key={title} className={`flex items-center gap-2.5 sm:gap-3 ${index !== 0 ? "md:border-l md:border-white/20 md:pl-6" : ""}`}>
                                <I size={19} strokeWidth={1.4} className="shrink-0 text-white/90 sm:h-[21px] sm:w-[21px]" />
                                <span className="text-[10px] font-medium leading-snug tracking-wide text-white/90 sm:text-xs">{title}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </Container>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="absolute right-7 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] lg:block"
            >
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/75">Hair · Skin · Beauty · Extensions</span>
            </motion.div>
        </section>
    );
}

/* ───────── TICKER ───────── */

const words = ["Hair", "Skin", "Beauty", "Extensions", "Makeup"];
function Ticker() {
    return (
        <Marquee className="border-b border-ink/10 bg-white py-6 md:py-8">
            {[...words, ...words].map((w, i) => (
                <span key={i} className="flex items-center">
                    <span className={`px-6 font-display text-5xl sm:text-7xl ${i % 2 ? "text-outline text-ink/60" : "text-ink"}`}>{w}</span>
                    <Sparkles size={26} strokeWidth={1.2} className="text-champagne" />
                </span>
            ))}
        </Marquee>
    );
}

/* ───────── STATS (replace numbers with your real ones) ───────── */

function Stats() {
    const stats = [
        [100000, "+", "Happy clients"],
        [5, "", "Signature services"],
        [3, "", "Studios in 2 countries"],
        [100, "%", "Personalised consultations"],
    ];
    return (
        <section className="bg-white py-16 sm:py-24">
            <Container>
                <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
                    {stats.map(([n, s, t], i) => (
                        <Fade key={t} delay={i * 0.1} className={`px-2 text-center ${i ? "lg:border-l lg:border-ink/10" : ""}`}>
                            <p className="font-display text-5xl tracking-[-0.04em] text-ink sm:text-7xl">
                                <Counter to={n} suffix={s} />
                            </p>
                            <p className="mx-auto mt-3 max-w-[160px] text-xs leading-5 text-ink/50">{t}</p>
                        </Fade>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/* ───────── INTRO ───────── */

function Intro() {
    return (
        <section className="relative overflow-hidden bg-[#f7f6f3] py-24 sm:py-32 lg:py-40">
            <Container className="grid items-center gap-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
                <div className="relative mx-auto w-full max-w-xl lg:mx-0">
                    <div className="relative w-[86%] overflow-hidden">
                        <Img src={img.salon2} alt="The Pearl White Hair Studio experience" className="arch aspect-[4/5] w-full" parallax />
                    </div>

                    <div className="absolute -bottom-10 right-0 w-[43%] overflow-hidden border-[7px] border-[#f7f6f3] shadow-xl">
                        <Img src={img.skin2} alt="Personalised beauty treatment" className="aspect-[4/5] w-full" />
                    </div>

                    {/* rotating seal */}
                    <div className="absolute right-[2%] top-10 grid h-28 w-28 place-items-center rounded-full bg-white shadow-lg sm:h-32 sm:w-32">
                        <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0">
                            <defs>
                                <path id="seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                            </defs>
                            <text className="fill-ink/70" style={{ fontSize: 6.6, letterSpacing: 1.6 }}>
                                <textPath href="#seal">PEARL WHITE · SINCE 2022 · BEAUTY & BEYOND ·</textPath>
                            </text>
                        </svg>
                        <Sparkles size={20} strokeWidth={1.2} className="text-champagne" />
                    </div>
                </div>

                <div>
                    <Label>More than a beauty destination</Label>
                    <Lines
                        lines={["A little time", "for yourself.", "A feeling that", "stays with you."]}
                        className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[4.3rem]"
                    />
                    <Fade delay={0.2} className="mt-8 max-w-lg space-y-5 text-sm leading-8 text-ink/65">
                        <p>
                            At Pearl White, we believe beauty should feel personal. It begins with understanding you: your style, your preferences and the little details that make you unique.
                        </p>
                        <p>
                            From expert hair care and skin treatments to extensions and occasion makeup, our team brings thoughtful attention and professional care to every visit.
                        </p>
                    </Fade>
                    <Fade delay={0.3} className="mt-10 flex flex-wrap items-center gap-7">
                        <Btn to="/about" variant="outline">Discover our story</Btn>
                        <span className="text-xs text-ink/45">Alappuzha, Ernakulam and Sharjah</span>
                    </Fade>
                </div>
            </Container>
        </section>
    );
}

/* ───────── SERVICES — expanding panels ───────── */

const services = [
    { title: "Hair Services", subtitle: "The art of beautiful hair", text: "From transformative treatments to beautiful everyday styling, discover hair care designed around you.", image: img.hair2, path: "/hair-services" },
    { title: "Skin & Beauty", subtitle: "Your natural radiance", text: "Thoughtful skin and beauty treatments that let your natural glow take centre stage.", image: img.skin3, path: "/skin-beauty" },
    { title: "Hair Extensions", subtitle: "More length. More possibilities.", text: "Explore premium hair extension solutions for the look, length and volume you desire.", image: img.hair4, path: "/hair-extensions" },
    { title: "Makeup", subtitle: "Made for your moments", text: "Beautifully considered makeup for weddings, celebrations and every special occasion.", image: img.bride, path: "/makeup" },
];

function Services() {
    const [a, setA] = useState(0);
    return (
        <section className="bg-white py-24 sm:py-32 lg:py-40">
            <Container>
                <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-2 lg:items-end">
                    <Head label="Our specialities" lines={["Beauty, in every", "beautiful detail."]} />
                    <Fade className="max-w-md text-sm leading-7 text-ink/60 lg:justify-self-end">
                        <p>A complete world of professional beauty services under one roof. Thoughtfully selected treatments, skilled hands and a personal approach.</p>
                    </Fade>
                </div>

                <div className="flex flex-col gap-3 lg:h-[640px] lg:flex-row">
                    {services.map((s, i) => (
                        <Link
                            key={s.title}
                            to={s.path}
                            onMouseEnter={() => setA(i)}
                            onFocus={() => setA(i)}
                            className={`group relative block h-[420px] overflow-hidden bg-ink transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:h-full lg:basis-0 ${a === i ? "lg:grow-[3.4]" : "lg:grow"}`}
                        >
                            <div className="absolute inset-0">
                                <Img src={s.image} alt={s.title} className="h-full w-full" imgClassName="transition-transform duration-[1600ms] group-hover:scale-105" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />

                            <span className={`absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 font-display text-2xl text-white transition-opacity duration-500 [writing-mode:vertical-rl] lg:block ${a === i ? "opacity-0" : "opacity-100"}`}>
                                {s.title}
                            </span>

                            <span className={`absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-all duration-500 group-hover:bg-champagne ${a === i ? "lg:scale-100 lg:opacity-100" : "lg:scale-50 lg:opacity-0"}`}>
                                <ArrowUpRight size={18} strokeWidth={1.5} />
                            </span>

                            <div className={`absolute inset-x-6 bottom-6 text-white transition-all duration-700 sm:inset-x-8 sm:bottom-8 ${a === i ? "lg:translate-y-0 lg:opacity-100" : "lg:translate-y-4 lg:opacity-0"}`}>
                                <p className="mb-2 text-xs text-white/70">{s.subtitle}</p>
                                <h3 className="font-display text-4xl tracking-[-0.03em]">{s.title}</h3>
                                <p className="mt-3 max-w-sm text-xs leading-6 text-white/75">{s.text}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/* ───────── TREATMENTS — draggable carousel ───────── */

const treatments = [
    { title: "Straightening", description: "Sleek, smooth-looking hair with a polished finish.", image: img.hair2 },
    { title: "Smoothening", description: "Softer texture and a beautifully manageable feel.", image: img.hair1 },
    { title: "Hair Botox", description: "A nourishing treatment for a smoother, shinier appearance.", image: img.hair3 },
    { title: "Volumizing", description: "Beautiful body, movement and fuller-looking hair.", image: img.hair5 },
    { title: "Hair Colouring", description: "Shades and colour techniques that complement you.", image: img.hair4 },
];

function Treatments() {
    const rail = useRef(null);
    const go = (d) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });

    return (
        <section className="relative overflow-hidden bg-[#1c1e20] py-24 text-white sm:py-32 lg:py-40">
            <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-white/[0.035] blur-[120px]" />
            <Container className="relative">
                <div className="mb-14 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                    <div>
                        <Head label="Hair, with intention" lines={["A better hair", "day begins here."]} light className="mb-6" />
                        <p className="max-w-md text-sm leading-7 text-white/55">
                            Every hair journey is different. Explore our specialised treatments and find the care that feels right for your hair.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={() => go(-1)} aria-label="Previous treatments" className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-ink">
                            <ArrowLeft size={18} strokeWidth={1.5} />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Next treatments" className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-ink">
                            <ArrowRight size={18} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>

                <div ref={rail} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:-mx-0 sm:px-0">
                    {treatments.map((t) => (
                        <article key={t.title} className="group relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden bg-white/5 sm:w-[340px]">
                            <Img src={t.image} alt={t.title} className="h-full w-full" imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.07]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                            <div className="absolute inset-x-6 bottom-6">
                                <h3 className="font-display text-3xl">{t.title}</h3>
                                <p className="mt-2 max-h-0 overflow-hidden text-xs leading-6 text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 max-lg:max-h-24 max-lg:opacity-100">
                                    {t.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12">
                    <Btn to="/hair-services" variant="light">Explore all hair services</Btn>
                </div>
            </Container>
        </section>
    );
}

/* ───────── PROCESS — scroll-drawn timeline ───────── */

const steps = [
    { icon: MessageCircle, title: "We listen first.", text: "Your preferences, concerns and vision come before anything else. Every visit begins with a conversation." },
    { icon: SlidersHorizontal, title: "We tailor the plan.", text: "Honest recommendations on treatments, products and styles that suit your hair, skin and lifestyle." },
    { icon: Scissors, title: "We craft with care.", text: "Skilled hands, premium products and a hygienic space, so you can relax while we work." },
    { icon: Heart, title: "We help you keep it.", text: "Simple aftercare advice to help your results look beautiful long after you leave." },
];

function Process() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 70%"] });

    return (
        <section className="bg-[#f7f6f3] py-24 sm:py-32 lg:py-40">
            <Container className="grid gap-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-28">
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <Head label="The Pearl White approach" lines={["Not just a", "salon visit.", "An experience."]} />
                    <p className="mt-7 max-w-sm text-sm leading-7 text-ink/60">
                        We want every visit to feel comfortable, considered and completely your own.
                    </p>
                    <div className="mt-10">
                        <Btn to="/contact" variant="outline">Book a consultation</Btn>
                    </div>
                </div>

                <div ref={ref} className="relative">
                    <div className="absolute bottom-2 left-5 top-2 w-px bg-ink/10" />
                    <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-2 left-5 top-2 w-px origin-top bg-champagne" />

                    {steps.map(({ icon: I, title, text }, i) => (
                        <Fade key={title} delay={0.05} className="relative pb-14 pl-16 last:pb-0 sm:pl-20">
                            <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-[#f7f6f3] text-ink">
                                <I size={16} strokeWidth={1.4} />
                            </span>
                            <p className="text-xs text-ink/40">Step {i + 1}</p>
                            <h3 className="mt-1 font-display text-3xl tracking-[-0.03em] sm:text-4xl">{title}</h3>
                            <p className="mt-4 max-w-md text-sm leading-7 text-ink/55">{text}</p>
                        </Fade>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/* ───────── BRIDAL — parallax feature ───────── */

function Bridal() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

    return (
        <section ref={ref} className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#17191c] py-24 text-white">
            <motion.img src={img.bride} alt="" style={{ y }} className="absolute -top-[12%] left-0 -z-20 h-[124%] w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />

            <Container>
                <div className="max-w-xl">
                    <Label light>Bridal and occasion makeup</Label>
                    <Lines lines={["Your day.", "Your look."]} className="text-5xl leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-8xl" />
                    <Fade delay={0.2} className="mt-7 max-w-md text-sm leading-7 text-white/80">
                        <p>
                            Weddings, engagements, receptions and celebrations. Tell us about the moment and we will design makeup that looks like you, only more radiant.
                        </p>
                    </Fade>
                    <Fade delay={0.3} className="mt-9 flex flex-wrap gap-3">
                        {["Bridal", "Engagement", "Party", "Photoshoot"].map((t) => (
                            <span key={t} className="rounded-full border border-white/35 px-4 py-2 text-xs text-white/90 backdrop-blur-sm">{t}</span>
                        ))}
                    </Fade>
                    <Fade delay={0.4} className="mt-10">
                        <Btn to="/makeup" variant="light">Explore makeup</Btn>
                    </Fade>
                </div>
            </Container>
        </section>
    );
}

/* ───────── GALLERY — bento grid ───────── */

const tiles = [
    { image: img.hair1, title: "Beautiful hair", cls: "col-span-2 row-span-2" },
    { image: img.makeup1, title: "The art of makeup", cls: "" },
    { image: img.skin2, title: "A moment of care", cls: "" },
    { image: img.hair3, title: "Shine, restored", cls: "" },
    { image: img.skin3, title: "Natural radiance", cls: "" },
    { image: img.bride, title: "Special occasions", cls: "col-span-2" },
    { image: img.hair4, title: "Colour, considered", cls: "col-span-2" },
];

function Gallery() {
    return (
        <section className="bg-white py-24 sm:py-32 lg:py-40">
            <Container>
                <div className="mb-14 flex flex-col justify-between gap-7 sm:flex-row sm:items-end lg:mb-20">
                    <Head label="A glimpse of Pearl White" lines={["Beauty worth", "remembering."]} />
                    <Fade className="max-w-xs text-sm leading-7 text-ink/55">
                        <p>A collection of beauty, creativity and little moments from our studios.</p>
                    </Fade>
                </div>

                <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
                    {tiles.map((t) => (
                        <Link key={t.title} to="/gallery" className={`group relative block overflow-hidden bg-[#e9e7e2] ${t.cls}`}>
                            <Img src={t.image} alt={t.title} className="h-full w-full" imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:opacity-100" />
                            <p className="absolute bottom-4 left-4 text-xs text-white opacity-0 transition-all duration-500 group-hover:opacity-100 max-lg:opacity-100 sm:text-sm">
                                {t.title}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="mt-14 text-center">
                    <Btn to="/gallery" variant="outline">Explore the gallery</Btn>
                </div>
            </Container>
        </section>
    );
}

/* ───────── TESTIMONIALS — auto-advancing ───────── */

function Testimonials() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const total = testimonials?.length || 0;

    useEffect(() => {
        if (paused || total < 2) return;
        const t = setInterval(() => setActive((a) => (a + 1) % total), 6500);
        return () => clearInterval(t);
    }, [paused, total]);

    if (!total) return null;
    const current = testimonials[active];

    return (
        <section className="bg-[#f7f6f3] py-24 sm:py-32 lg:py-40">
            <Container className="grid items-center gap-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
                <div className="relative mx-auto w-full max-w-md">
                    <Img src={img.makeup1} alt="A Pearl White beauty experience" className="arch aspect-[4/5] w-full" parallax />
                    <div className="absolute -bottom-6 -right-3 bg-white px-6 py-5 shadow-lg sm:-right-8 sm:px-8">
                        <p className="font-display text-3xl text-ink">Thank you.</p>
                        <p className="mt-1 text-xs text-ink/45">For choosing Pearl White</p>
                    </div>
                </div>

                <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="lg:pl-4">
                    <Label>Words from our clients</Label>
                    <div className="mb-8 flex items-center gap-1 text-champagne">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={15} fill="currentColor" strokeWidth={0} />)}
                    </div>

                    <div className="min-h-[240px] sm:min-h-[280px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.45, ease }}
                            >
                                <span className="font-display text-7xl leading-none text-champagne/40">“</span>
                                <p className="font-display text-2xl leading-[1.35] tracking-[-0.02em] text-ink sm:text-4xl">{current.text}</p>
                                <div className="mt-8">
                                    <p className="text-sm font-medium text-ink">{current.name}</p>
                                    <p className="mt-1 text-xs text-ink/45">{current.service}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 flex items-center gap-2">
                        {testimonials.map((item, i) => (
                            <button
                                key={`${item.name}-${i}`}
                                type="button"
                                onClick={() => setActive(i)}
                                aria-label={`Show review by ${item.name}`}
                                aria-pressed={active === i}
                                className={`h-1 transition-all duration-500 ${active === i ? "w-12 bg-champagne" : "w-5 bg-ink/20 hover:bg-ink/50"}`}
                            />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}

/* ───────── FAQ ───────── */

const faqs = [
    ["Do I need to book in advance?", "Appointments are recommended so we can give you our full attention. You can book through our contact page or message us directly on WhatsApp."],
    ["How do I choose the right hair treatment?", "Tell us about your hair, what you have tried before and the result you want. Our team will recommend the treatment that suits your hair type and lifestyle."],
    ["Do you offer bridal and occasion makeup?", "Yes. We create makeup for weddings, engagements, parties and photoshoots. Share your date and the look you have in mind and we will plan it with you."],
    ["Where are your studios?", "You can visit us in Alappuzha, Ernakulam and Sharjah. Addresses and opening hours are listed below."],
    ["Can I ask questions before booking?", "Of course. Send us a message on WhatsApp and our team will help with services, availability and what to expect."],
];

function FAQ() {
    const [open, setOpen] = useState(0);
    return (
        <section className="bg-white py-24 sm:py-32 lg:py-36">
            <Container className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
                <div>
                    <Head label="Good to know" lines={["Questions,", "answered."]} />
                    <p className="mt-6 max-w-sm text-sm leading-7 text-ink/55">Can't find what you need? Talk to our team and we will happily help.</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Btn href={whatsappUrl()} variant="outline" icon={<WhatsAppIcon className="h-4 w-4" />}>WhatsApp us</Btn>
                        <Btn to="/contact" variant="outline">Contact page</Btn>
                    </div>
                </div>

                <div className="border-t border-ink/15">
                    {faqs.map(([q, a], i) => (
                        <div key={q} className="border-b border-ink/15">
                            <button
                                type="button"
                                onClick={() => setOpen(open === i ? -1 : i)}
                                aria-expanded={open === i}
                                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                            >
                                <span className="font-display text-xl tracking-[-0.02em] text-ink sm:text-2xl">{q}</span>
                                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-500 ${open === i ? "rotate-45 border-ink bg-ink text-white" : ""}`}>
                                    <Plus size={15} />
                                </span>
                            </button>
                            <AnimatePresence initial={false}>
                                {open === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.5, ease }}
                                        className="overflow-hidden"
                                    >
                                        <p className="max-w-xl pb-7 text-sm leading-7 text-ink/60">{a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/* ───────── BRANCHES ───────── */

function Branches() {
    return (
        <section className="bg-[#f7f6f3] py-24 sm:py-32 lg:py-36">
            <Container>
                <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <Head label="Find your Pearl White" lines={["Closer to you.", "Always welcoming."]} />
                    <p className="max-w-md text-sm leading-7 text-ink/55 lg:justify-self-end">
                        Visit one of our studios and discover a beauty experience shaped around your needs.
                    </p>
                </div>

                <div className="border-t border-ink/15">
                    {branches.map((b) => (
                        <div
                            key={b.id}
                            className="group grid gap-5 border-b border-ink/15 py-8 transition-colors duration-500 hover:bg-white sm:py-10 lg:grid-cols-[1fr_1.1fr_auto] lg:items-center lg:px-6"
                        >
                            <div>
                                <h3 className="font-display text-3xl tracking-[-0.03em] text-ink transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">{b.city}</h3>
                                {b.tag && <p className="mt-2 text-xs text-ink/45">{b.tag}</p>}
                            </div>

                            <div className="flex gap-3 text-xs leading-6 text-ink/55">
                                <MapPin size={15} strokeWidth={1.4} className="mt-1 shrink-0 text-champagne" />
                                <div>
                                    <p>{b.address}</p>
                                    {b.hours?.[0] && <p className="mt-1">{b.hours[0]}</p>}
                                </div>
                            </div>

                            <Link to="/contact" className="inline-flex w-fit items-center gap-3 text-xs font-medium text-ink transition-all duration-300 hover:gap-5">
                                Visit us
                                <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                                    <ArrowUpRight size={15} />
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

/* ───────── PAGE ───────── */

export default function Home() {
    const { scrollYProgress } = useScroll();
    return (
        <>
            <Seo
                title="Pearl White Hair Studio | Premium Hair, Skin, Makeup & Extensions in Alappuzha, Kochi & Sharjah"
                description="Discover professional hair treatments, skin and beauty services, bridal makeup and premium hair extensions at Pearl White Hair Studio in Alappuzha, Ernakulam and Sharjah."
            />

            <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-champagne" />

            <Hero />
            <Ticker />
            <Stats />
            <Intro />
            <Services />
            <Treatments />
            <Process />
            <Bridal />
            <Gallery />
            <Testimonials />
            <FAQ />
            <Branches />

            <CTA lines={["Meet the team", "behind the glow."]} text="Book a consultation and tell us how you'd like to look and feel." image={img.hair1} />
        </>
    );
}