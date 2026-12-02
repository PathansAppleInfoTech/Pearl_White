import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Star, Quote, Phone, MapPin, Gem, Users, Leaf, ShieldCheck, Heart, Sparkles, ArrowUpRight } from "lucide-react";
import { Seo, Btn, Img, Icon, Lines, Fade, Label, Marquee, Container, Count, WhatsAppIcon, ease } from "../lib/ui";
import CTA from "../components/CTA";
import { img } from "../data/images";
import { branches, whatsappUrl } from "../data/siteConfig";
import { testimonials } from "../data/services";

const trust = [[Users, "Expert professionals"], [Leaf, "Premium products"], [ShieldCheck, "Hygienic and safe"], [Heart, "Personalised care"]];



function Hero() {
    return (
        <section className="relative isolate flex min-h-[720px] h-[100svh] max-h-[1000px] items-end overflow-hidden bg-[#252525] sm:min-h-[760px]">

            {/* Full-width background image */}
            <motion.img
                src="/assets/images/hero.png"
                alt="Pearl White Hair Studio"
                loading="eager"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease }}
                className="absolute inset-0 -z-30 h-full w-full object-cover object-[65%_center] sm:object-center"
            />

            {/* Soft, cinematic overlays */}
            <div className="absolute inset-0 -z-20 bg-black/10" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/30 to-transparent sm:from-black/55 sm:via-black/20" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

            {/* Hero content */}
            <Container className="relative pb-8 pt-32 sm:pb-12 lg:pb-14">

                <div className="max-w-2xl">

                    {/* Eyebrow */}
                    <Fade y={15}>
                        <div className="mb-5 flex items-center gap-3 sm:mb-7">
                            <span className="h-px w-8 bg-white/70" />
                            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-white/90 sm:text-[10px]">
                                Beauty & Beyond · Alappuzha
                            </p>
                        </div>
                    </Fade>

                    {/* Headline */}
                    <Lines
                        as="h1"
                        italicLast
                        delay={0.15}
                        lines={[
                            "Your Beauty.",
                            "Your Signature."
                        ]}
                        className="max-w-2xl text-[2.8rem] leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[5.2rem]"
                    />

                    {/* Description */}
                    <Fade delay={0.55} y={18}>
                        <p className="mt-5 max-w-md text-[12px] leading-[1.8] text-white/85 sm:mt-6 sm:text-sm sm:leading-7">
                            Beautiful hair, radiant skin and flawless makeup.
                            Experience personalised beauty care with a team
                            that understands you.
                        </p>
                    </Fade>

                    {/* Buttons */}
                    <Fade delay={0.75} y={18}>
                        <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">

                            <Btn
                                to="/contact"
                                variant="light"
                                icon={<CalendarDays size={15} />}
                                className="px-5 py-3 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs"
                            >
                                Book Appointment
                            </Btn>

                            <Btn
                                href={whatsappUrl()}
                                variant="glass"
                                icon={<WhatsAppIcon className="h-4 w-4" />}
                                className="px-5 py-3 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs"
                            >
                                WhatsApp Enquiry
                            </Btn>

                        </div>
                    </Fade>

                </div>

                {/* Trust section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1, ease }}
                    className="mt-12 border-t border-white/25 pt-5 sm:mt-16 sm:pt-7"
                >
                    <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4 md:gap-6">

                        {trust.map(([I, title], index) => (
                            <div
                                key={title}
                                className={`flex items-center gap-2.5 sm:gap-3 ${index !== 0
                                        ? "md:border-l md:border-white/20 md:pl-6"
                                        : ""
                                    }`}
                            >
                                <I
                                    size={19}
                                    strokeWidth={1.4}
                                    className="shrink-0 text-white/90 sm:h-[21px] sm:w-[21px]"
                                />

                                <span className="text-[10px] font-medium leading-snug tracking-wide text-white/90 sm:text-xs">
                                    {title}
                                </span>
                            </div>
                        ))}

                    </div>
                </motion.div>

            </Container>

            {/* Side detail - desktop only */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="absolute right-7 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] lg:block"
            >
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/75">
                    Hair · Skin · Beauty · Extensions
                </span>
            </motion.div>

        </section>
    );
}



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

/* ─────────────────────────────────────────────
   INTRO — THE PEARL WHITE EXPERIENCE
───────────────────────────────────────────── */

function Intro() {
    return (
        <section className="relative overflow-hidden bg-white py-24 sm:py-32 lg:py-40">
            <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">

                <div className="relative mx-auto w-full max-w-xl lg:mx-0">
                    <div className="relative w-[86%] overflow-hidden">
                        <Img
                            src={img.salon2}
                            alt="The Pearl White Hair Studio experience"
                            className="arch aspect-[4/5] w-full"
                            parallax
                        />
                    </div>

                    <div className="absolute -bottom-10 right-0 w-[43%] overflow-hidden border-[7px] border-white shadow-xl">
                        <Img
                            src={img.skin2}
                            alt="Personalised beauty treatment"
                            className="aspect-[4/5] w-full"
                        />
                    </div>

                    <div className="absolute left-0 top-8 hidden -translate-x-1/2 lg:block">
                        <span className="[writing-mode:vertical-rl] rotate-180 text-[9px] uppercase tracking-[0.3em] text-ink/40">
                            A little more you · Since 2022
                        </span>
                    </div>

                    <div className="absolute -bottom-16 left-0 hidden font-display text-[clamp(4rem,8vw,7rem)] leading-none tracking-[-0.08em] text-ink/[0.045] sm:block">
                        BEAUTY
                    </div>
                </div>

                <div className="pt-5 lg:pt-0">
                    <Label>More than a beauty destination</Label>

                    <Lines
                        lines={[
                            "A little time",
                            "for yourself.",
                            "A feeling that",
                            "stays with you."
                        ]}
                        className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[4.3rem]"
                    />

                    <Fade delay={0.2} className="mt-8 max-w-lg space-y-5 text-sm leading-8 text-ink/65">
                        <p>
                            At Pearl White, we believe beauty should feel personal.
                            It begins with understanding you — your style, your
                            preferences and the little details that make you unique.
                        </p>

                        <p>
                            From expert hair care and skin treatments to
                            extensions and occasion makeup, our team brings
                            thoughtful attention and professional care to every visit.
                        </p>
                    </Fade>

                    <Fade delay={0.3} className="mt-10 flex flex-wrap items-center gap-7">
                        <Btn to="/about" variant="outline">
                            Discover our story
                        </Btn>

                        <span className="text-[10px] uppercase tracking-[0.2em] text-ink/40">
                            Alappuzha · Ernakulam · Sharjah
                        </span>
                    </Fade>

                    <div className="mt-14 grid max-w-md grid-cols-3 border-t border-ink/10 pt-7">
                        {[
                            ["01", "Personalised care"],
                            ["02", "Expert hands"],
                            ["03", "Thoughtful details"],
                        ].map(([n, t]) => (
                            <div key={n}>
                                <span className="font-display text-2xl text-ink/30">{n}</span>
                                <p className="mt-2 max-w-[100px] text-[11px] leading-5 text-ink/60">
                                    {t}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   SERVICES — EDITORIAL IMAGE SHOWCASE
───────────────────────────────────────────── */

const services = [
    {
        number: "01",
        title: "Hair Services",
        subtitle: "The art of beautiful hair",
        text: "From transformative treatments to beautiful everyday styling, discover hair care designed around you.",
        image: img.hair2,
        path: "/hair-services",
        size: "lg:col-span-7",
        imageClass: "aspect-[5/4] lg:aspect-[1.35/1]",
    },
    {
        number: "02",
        title: "Skin & Beauty",
        subtitle: "Your natural radiance",
        text: "Thoughtful skin and beauty treatments that let your natural glow take centre stage.",
        image: img.skin3,
        path: "/skin-beauty",
        size: "lg:col-span-5 lg:mt-32",
        imageClass: "aspect-[5/4] lg:aspect-[4/5]",
    },
    {
        number: "03",
        title: "Hair Extensions",
        subtitle: "More length. More possibilities.",
        text: "Explore premium hair extension solutions for the look, length and volume you desire.",
        image: img.hair4,
        path: "/hair-extensions",
        size: "lg:col-span-5",
        imageClass: "aspect-[5/4] lg:aspect-[4/5]",
    },
    {
        number: "04",
        title: "Makeup",
        subtitle: "Made for your moments",
        text: "Beautifully considered makeup for weddings, celebrations and every special occasion.",
        image: img.bride,
        path: "/makeup",
        size: "lg:col-span-7 lg:mt-32",
        imageClass: "aspect-[5/4] lg:aspect-[1.35/1]",
    },
];

function Services() {
    return (
        <section className="bg-[#f7f6f3] py-24 sm:py-32 lg:py-40">
            <Container>

                <div className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-2 lg:items-end">
                    <div>
                        <Label>Our specialities</Label>

                        <Lines
                            lines={["Beauty, in every", "beautiful detail."]}
                            className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                        />
                    </div>

                    <Fade className="max-w-md text-sm leading-7 text-ink/60 lg:justify-self-end">
                        <p>
                            Discover a complete world of professional beauty
                            services, brought together under one roof.
                            Thoughtfully selected treatments, skilled hands
                            and a personal approach.
                        </p>
                    </Fade>
                </div>

                <div className="grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-24">

                    {services.map((service) => (
                        <Link
                            key={service.number}
                            to={service.path}
                            className={`group block ${service.size}`}
                        >
                            <div className="relative overflow-hidden bg-[#e9e7e2]">
                                <Img
                                    src={service.image}
                                    alt={service.title}
                                    className={`w-full ${service.imageClass}`}
                                    imgClassName="transition-transform duration-[1500ms] group-hover:scale-[1.045]"
                                />

                                <span className="absolute left-5 top-5 text-[10px] font-medium tracking-[0.2em] text-white drop-shadow">
                                    {service.number}
                                </span>

                                <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-ink group-hover:text-white">
                                    <ArrowUpRight size={18} strokeWidth={1.5} />
                                </span>
                            </div>

                            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                <div>
                                    <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-ink/40">
                                        {service.subtitle}
                                    </p>

                                    <h3 className="font-display text-3xl tracking-[-0.03em] text-ink sm:text-4xl">
                                        {service.title}
                                    </h3>
                                </div>

                                <p className="max-w-xs text-[12px] leading-6 text-ink/55 sm:pt-7">
                                    {service.text}
                                </p>
                            </div>

                            <div className="mt-6 h-px w-full origin-left bg-ink/15 transition-transform duration-700 group-hover:scale-x-100" />
                        </Link>
                    ))}

                </div>
            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   HAIR TREATMENTS — SIGNATURE FEATURE
───────────────────────────────────────────── */

const treatments = [
    {
        icon: "Waves",
        title: "Straightening",
        description: "Sleek, smooth-looking hair with a polished finish.",
        image: img.hair2,
    },
    {
        icon: "Droplets",
        title: "Smoothening",
        description: "Softer texture and a beautifully manageable feel.",
        image: img.hair1,
    },
    {
        icon: "Sparkles",
        title: "Hair Botox",
        description: "A nourishing treatment for a smoother, shinier appearance.",
        image: img.hair3,
    },
    {
        icon: "Wand2",
        title: "Volumizing",
        description: "Beautiful body, movement and fuller-looking hair.",
        image: img.hair5,
    },
    {
        icon: "Palette",
        title: "Hair Colouring",
        description: "Discover shades and colour techniques that complement you.",
        image: img.hair4,
    },
];

function Treatments() {
    const [active, setActive] = useState(0);

    return (
        <section className="relative overflow-hidden bg-[#1c1e20] py-24 text-white sm:py-32 lg:py-40">

            <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-white/[0.035] blur-[120px]" />

            <Container className="relative grid items-center gap-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">

                <div>
                    <Label light>Hair, with intention</Label>

                    <Lines
                        lines={["A better hair", "day begins here."]}
                        className="mb-7 text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                    />

                    <p className="mb-12 max-w-md text-sm leading-7 text-white/50">
                        Every hair journey is different. Explore our
                        specialised treatments and find the care that
                        feels right for your hair.
                    </p>

                    <div className="border-t border-white/15">
                        {treatments.map((treatment, index) => (
                            <button
                                key={treatment.title}
                                type="button"
                                onMouseEnter={() => setActive(index)}
                                onFocus={() => setActive(index)}
                                onClick={() => setActive(index)}
                                aria-pressed={active === index}
                                className="group flex w-full items-center gap-5 border-b border-white/15 py-5 text-left"
                            >
                                <span className="w-7 text-[10px] tabular-nums text-white/30">
                                    0{index + 1}
                                </span>

                                <span className={`flex-1 font-display text-2xl transition-all duration-500 sm:text-3xl ${active === index
                                        ? "translate-x-2 text-white"
                                        : "text-white/45 group-hover:text-white/80"
                                    }`}>
                                    {treatment.title}
                                </span>

                                <ArrowUpRight
                                    size={17}
                                    className={`transition-all duration-500 ${active === index
                                            ? "translate-x-0 opacity-100"
                                            : "-translate-x-2 opacity-0"
                                        }`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-xs text-xs leading-6 text-white/45">
                            {treatments[active].description}
                        </p>

                        <Btn to="/hair-services" variant="light">
                            Explore treatments
                        </Btn>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                    <div className="absolute -inset-4 border border-white/15" />

                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, scale: 1.04 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                transition={{ duration: 0.7, ease }}
                                className="absolute inset-0"
                            >
                                <Img
                                    src={treatments[active].image}
                                    alt={treatments[active].title}
                                    reveal={false}
                                    className="h-full w-full"
                                />
                            </motion.div>
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                        <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.25em] text-white/70">
                                    Pearl White Hair Studio
                                </p>

                                <h3 className="mt-2 font-display text-3xl text-white sm:text-4xl">
                                    {treatments[active].title}
                                </h3>
                            </div>

                            <span className="text-sm text-white/75">
                                0{active + 1} / 05
                            </span>
                        </div>
                    </div>
                </div>

            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   BRAND EXPERIENCE — WHY PEARL WHITE
───────────────────────────────────────────── */

function Experience() {
    const points = [
        {
            number: "01",
            title: "We listen first.",
            text: "Your preferences, your concerns and your vision matter. We believe great beauty care begins with understanding you.",
        },
        {
            number: "02",
            title: "Expertise in every detail.",
            text: "Our team brings professional attention and thoughtful recommendations to your beauty experience.",
        },
        {
            number: "03",
            title: "Care you can feel.",
            text: "From the products we choose to the space we create, your comfort and care remain important.",
        },
    ];

    return (
        <section className="bg-white py-24 sm:py-32 lg:py-40">
            <Container className="grid gap-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-28">

                <div className="lg:sticky lg:top-32 lg:self-start">
                    <Label>The Pearl White approach</Label>

                    <Lines
                        lines={["Not just a", "salon visit.", "An experience."]}
                        className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                    />

                    <p className="mt-7 max-w-sm text-sm leading-7 text-ink/60">
                        We want every visit to feel comfortable,
                        considered and completely your own.
                    </p>

                    <div className="mt-10 hidden h-px w-24 bg-ink/30 lg:block" />
                </div>

                <div>
                    {points.map((point, index) => (
                        <Fade
                            key={point.number}
                            delay={index * 0.12}
                            className="border-t border-ink/15 py-9 last:border-b sm:py-12"
                        >
                            <div className="grid gap-5 sm:grid-cols-[65px_1fr]">
                                <span className="pt-2 text-[11px] tracking-[0.2em] text-ink/35">
                                    {point.number}
                                </span>

                                <div>
                                    <h3 className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                                        {point.title}
                                    </h3>

                                    <p className="mt-4 max-w-md text-sm leading-7 text-ink/55">
                                        {point.text}
                                    </p>
                                </div>
                            </div>
                        </Fade>
                    ))}
                </div>

            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   GALLERY — CURATED VISUAL MOMENTS
───────────────────────────────────────────── */

function Gallery() {
    const gallery = [
        { image: img.hair1, title: "Beautiful hair", shape: "aspect-[4/5]" },
        { image: img.makeup1, title: "The art of makeup", shape: "aspect-[5/4]" },
        { image: img.skin2, title: "A moment of care", shape: "aspect-[4/5]" },
        { image: img.bride, title: "Special occasions", shape: "aspect-[5/4]" },
    ];

    return (
        <section className="overflow-hidden bg-[#f7f6f3] py-24 sm:py-32 lg:py-40">
            <Container>

                <div className="mb-14 flex flex-col justify-between gap-7 sm:flex-row sm:items-end lg:mb-20">
                    <div>
                        <Label>A glimpse of Pearl White</Label>

                        <Lines
                            lines={["Beauty worth", "remembering."]}
                            className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                        />
                    </div>

                    <Fade className="max-w-xs text-sm leading-7 text-ink/55">
                        <p>
                            A collection of beauty, creativity and
                            little moments from our studios.
                        </p>
                    </Fade>
                </div>

                <div className="grid grid-cols-2 items-start gap-3 sm:gap-6 lg:grid-cols-4">

                    {gallery.map((item, index) => (
                        <Link
                            key={item.title}
                            to="/gallery"
                            className={`group block ${index % 2 === 1 ? "mt-12 lg:mt-20" : ""
                                }`}
                        >
                            <div className="relative overflow-hidden bg-[#e9e7e2]">
                                <Img
                                    src={item.image}
                                    alt={item.title}
                                    className={`w-full ${item.shape}`}
                                    imgClassName="transition-transform duration-[1400ms] group-hover:scale-105"
                                />

                                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                                    <ArrowUpRight size={15} />
                                </span>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-2">
                                <p className="text-xs text-ink/70 sm:text-sm">
                                    {item.title}
                                </p>

                                <span className="text-[9px] text-ink/35">
                                    0{index + 1}
                                </span>
                            </div>
                        </Link>
                    ))}

                </div>

                <div className="mt-14 text-center">
                    <Btn to="/gallery" variant="outline">
                        Explore the gallery
                    </Btn>
                </div>

            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   TESTIMONIALS — CLIENT STORIES
───────────────────────────────────────────── */

function Testimonials() {
    const [active, setActive] = useState(0);

    if (!testimonials?.length) return null;

    const current = testimonials[active];

    return (
        <section className="bg-white py-24 sm:py-32 lg:py-40">
            <Container className="grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">

                <div className="relative mx-auto w-full max-w-md">
                    <Img
                        src={img.makeup1}
                        alt="A Pearl White beauty experience"
                        className="arch aspect-[4/5] w-full"
                        parallax
                    />

                    <div className="absolute -bottom-6 -right-3 bg-[#f7f6f3] px-6 py-5 sm:-right-8 sm:px-8">
                        <p className="font-display text-3xl text-ink">
                            Thank you.
                        </p>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-ink/45">
                            For choosing Pearl White
                        </p>
                    </div>
                </div>

                <div className="lg:pl-4">
                    <Label>Words from our clients</Label>

                    <div className="mb-8 flex items-center gap-1 text-ink/70">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                size={14}
                                fill="currentColor"
                                strokeWidth={0}
                            />
                        ))}
                    </div>

                    <div className="min-h-[230px] sm:min-h-[260px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.45, ease }}
                            >
                                <span className="font-display text-7xl leading-none text-ink/10">
                                    “
                                </span>

                                <p className="font-display text-2xl leading-[1.35] tracking-[-0.02em] text-ink sm:text-4xl">
                                    {current.text}
                                </p>

                                <div className="mt-8">
                                    <p className="text-sm font-medium text-ink">
                                        {current.name}
                                    </p>

                                    <p className="mt-1 text-xs text-ink/45">
                                        {current.service}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 flex items-center gap-2">
                        {testimonials.map((item, index) => (
                            <button
                                key={`${item.name}-${index}`}
                                type="button"
                                onClick={() => setActive(index)}
                                aria-label={`Show review by ${item.name}`}
                                aria-pressed={active === index}
                                className={`h-1 transition-all duration-500 ${active === index
                                        ? "w-12 bg-ink"
                                        : "w-5 bg-ink/20 hover:bg-ink/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

            </Container>
        </section>
    );
}


/* ─────────────────────────────────────────────
   LOCATIONS — VISIT OUR STUDIOS
───────────────────────────────────────────── */

function Branches() {
    return (
        <section className="bg-[#f7f6f3] py-24 sm:py-32 lg:py-36">
            <Container>

                <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <Label>Find your Pearl White</Label>

                        <Lines
                            lines={["Closer to you.", "Always welcoming."]}
                            className="text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                        />
                    </div>

                    <p className="max-w-md text-sm leading-7 text-ink/55 lg:justify-self-end">
                        Visit one of our studios and discover a beauty
                        experience shaped around your needs.
                    </p>
                </div>

                <div className="border-t border-ink/15">
                    {branches.map((branch, index) => (
                        <div
                            key={branch.id}
                            className="group grid gap-5 border-b border-ink/15 py-8 transition-colors duration-500 hover:bg-white sm:py-10 lg:grid-cols-[80px_1fr_1.1fr_auto] lg:items-center lg:px-6"
                        >
                            <span className="text-[10px] tracking-[0.2em] text-ink/35">
                                0{index + 1}
                            </span>

                            <div>
                                <h3 className="font-display text-3xl tracking-[-0.03em] text-ink sm:text-4xl">
                                    {branch.city}
                                </h3>

                                {branch.tag && (
                                    <p className="mt-2 text-[10px] uppercase tracking-[0.17em] text-ink/40">
                                        {branch.tag}
                                    </p>
                                )}
                            </div>

                            <div className="text-xs leading-6 text-ink/55">
                                <p>{branch.address}</p>

                                {branch.hours?.[0] && (
                                    <p className="mt-1">{branch.hours[0]}</p>
                                )}
                            </div>

                            <Link
                                to="/contact"
                                className="inline-flex w-fit items-center gap-3 text-xs font-medium text-ink transition-all duration-300 hover:gap-5"
                            >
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


/* ─────────────────────────────────────────────
   HOME PAGE
───────────────────────────────────────────── */

export default function Home() {
    return (
        <>
            <Seo
                title="Pearl White Hair Studio | Premium Hair, Skin, Makeup & Extensions in Alappuzha, Kochi & Sharjah"
                description="Discover professional hair treatments, skin and beauty services, bridal makeup and premium hair extensions at Pearl White Hair Studio in Alappuzha, Ernakulam and Sharjah."
            />

            <Hero />

            <Intro />

            <Services />

            <Treatments />

            <Experience />

            <Gallery />

            <Testimonials />

            <Branches />

            <CTA lines={["Meet the team", "behind the glow."]} text="Book a consultation and tell us how you'd like to look and feel." image={img.hair1} />

        </>
    );
}
