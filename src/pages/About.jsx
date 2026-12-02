
import {
    Gem,
    Leaf,
    ShieldCheck,
    Heart,
    ArrowUpRight,
    Sparkles
} from "lucide-react";

import {
    Seo,
    Img,
    Lines,
    Fade,
    Label,
    Container,
    Count,
    Btn
} from "../lib/ui";

import PageHero from "../components/PageHero";
import CTA from "../components/CTA";

import { img } from "../data/images";
import { branches } from "../data/siteConfig";

const timeline = [
    {
        year: "2022",
        title: "Where it began",
        description:
            "Pearl White opened its doors in Alappuzha with a simple belief: beauty should always feel personal."
    },
    {
        year: "Growing",
        title: "A growing community",
        description:
            "Through trust and word of mouth, we welcomed thousands of clients and became part of their special moments."
    },
    {
        year: "Ernakulam",
        title: "Expanding our presence",
        description:
            "Our studio at Oberon Mall brought the Pearl White experience to more clients in the heart of the city."
    },
    {
        year: "Sharjah",
        title: "Beyond borders",
        description:
            "Our journey reached Sharjah, extending our beauty experience to clients across the Gulf."
    }
];

const values = [
    {
        number: "01",
        icon: Gem,
        title: "Expertise in every detail",
        description:
            "Our professionals bring skill, experience and attention to detail to every service."
    },
    {
        number: "02",
        icon: Leaf,
        title: "Quality you can trust",
        description:
            "We choose trusted premium products with care for your hair, skin and overall wellbeing."
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Care without compromise",
        description:
            "Hygiene, safety and professional standards remain an essential part of every visit."
    },
    {
        number: "04",
        icon: Heart,
        title: "Beauty made personal",
        description:
            "We listen, understand your preferences and tailor every experience to your individual needs."
    }
];

export default function About() {
    return (
        <>
            <Seo
                path="/about"
                title="About Pearl White Hair Studio | Beauty Salon in Alappuzha"
                description="Discover the story of Pearl White Hair Studio. Professional hair, skin, makeup and beauty experiences in Alappuzha, Ernakulam and Sharjah."
            />

            {/* PAGE HERO */}
            <PageHero
                crumb="About Pearl White"
                lines={["More than beauty.", "A feeling of confidence."]}
                image={img.salon1}
                text="A beauty destination built around expert care, thoughtful experiences and the belief that every person deserves to feel their best."
            />

            {/* BRAND INTRODUCTION */}
            <section className="overflow-hidden py-24 sm:py-28 md:py-36">
                <Container>
                    <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">

                        <div className="relative">
                            <Fade>
                                <div className="relative pr-8 sm:pr-14">
                                    <Img
                                        src={img.salon2}
                                        alt="Pearl White Hair Studio interior and beauty experience"
                                        className="aspect-[4/5] w-full rounded-t-[12rem] rounded-b-[1.5rem] object-cover sm:rounded-t-[16rem]"
                                        parallax
                                    />

                                    <div className="absolute -bottom-8 -right-2 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#f3eee6] text-center sm:-right-5 sm:h-36 sm:w-36">
                                        <span className="font-display text-3xl text-ink sm:text-4xl">2022</span>
                                        <span className="mt-1 text-[8px] uppercase tracking-[0.18em] text-ink/55">
                                            Our beginning
                                        </span>
                                    </div>
                                </div>
                            </Fade>

                            <div className="absolute -left-4 top-12 -z-10 h-48 w-48 rounded-full border border-champagne/20 sm:-left-12 sm:h-64 sm:w-64" />
                        </div>

                        <div className="lg:py-10">
                            <Label>Our Story</Label>

                            <Lines
                                lines={[
                                    "A passion for beauty.",
                                    "A commitment to you."
                                ]}
                                italicLast
                                className="max-w-xl text-[2.7rem] leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-[3.7rem]"
                            />

                            <Fade delay={0.2} className="mt-7 max-w-xl space-y-5 text-sm leading-8 text-ink/65 sm:text-base">
                                <p>
                                    Pearl White was founded in 2022 with a vision to bring professional, high-quality salon services to Alappuzha.
                                </p>

                                <p>
                                    We believe beauty is personal. It is not about changing who you are, but helping you express yourself with confidence. From the smallest detail to a complete transformation, every experience is shaped around your needs.
                                </p>

                                <p>
                                    Today, Pearl White continues to grow through the trust of our clients, the dedication of our team and our commitment to thoughtful beauty care.
                                </p>
                            </Fade>

                            <Fade delay={0.35}>
                                <div className="mt-9">
                                    <Btn to="/services" variant="outline" icon={<ArrowUpRight size={16} />}>
                                        Explore Our Services
                                    </Btn>
                                </div>
                            </Fade>

                            <Fade delay={0.45}>
                                <div className="mt-14 grid grid-cols-2 gap-7 border-t border-ink/10 pt-8 sm:flex sm:gap-14">
                                    <div>
                                        <p className="font-display text-4xl text-ink sm:text-5xl">
                                            2022
                                        </p>
                                        <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/50">
                                            Established
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-display text-4xl text-ink sm:text-5xl">
                                            <Count to={5000} suffix="+" />
                                        </p>
                                        <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/50">
                                            Happy clients
                                        </p>
                                    </div>

                                    <div className="col-span-2 sm:col-span-1">
                                        <p className="font-display text-4xl text-ink sm:text-5xl">
                                            3
                                        </p>
                                        <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/50">
                                            Studio locations
                                        </p>
                                    </div>
                                </div>
                            </Fade>
                        </div>
                    </div>
                </Container>
            </section>

            {/* BRAND PHILOSOPHY */}
            <section className="relative overflow-hidden bg-[#1c1e21] text-white">
                <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />

                <Container className="relative grid gap-16 py-24 sm:py-28 md:grid-cols-2 md:gap-20 md:py-36">

                    <Fade>
                        <Label light>Our Mission</Label>

                        <Lines
                            lines={["Beauty with purpose.", "Care with meaning."]}
                            italicLast
                            className="max-w-lg text-[2.7rem] leading-[1.08] tracking-tight text-white sm:text-5xl"
                        />

                        <p className="mt-7 max-w-md text-sm leading-8 text-white/60 sm:text-base">
                            To deliver safe, high-quality and personalised beauty services that enhance natural beauty and help every client feel confident, comfortable and valued.
                        </p>
                    </Fade>

                    <Fade delay={0.2} className="md:border-l md:border-white/10 md:pl-16">
                        <Label light>Our Vision</Label>

                        <Lines
                            lines={["A name you trust.", "An experience you remember."]}
                            italicLast
                            className="max-w-lg text-[2.7rem] leading-[1.08] tracking-tight text-white sm:text-5xl"
                        />

                        <p className="mt-7 max-w-md text-sm leading-8 text-white/60 sm:text-base">
                            To become a trusted and preferred beauty destination, recognised for professional expertise, genuine care and an exceptional salon experience.
                        </p>
                    </Fade>

                </Container>
            </section>

            {/* OUR JOURNEY */}
            <section className="py-24 sm:py-28 md:py-36">
                <Container>

                    <div className="mb-16 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
                        <div>
                            <Label>Our Journey</Label>
                            <Lines
                                lines={["Growing with", "every connection."]}
                                italicLast
                                className="text-[2.7rem] leading-[1.08] sm:text-5xl"
                            />
                        </div>

                        <Fade className="max-w-md text-sm leading-7 text-ink/60 md:justify-self-end">
                            <p>
                                Every milestone represents the trust of our clients, the dedication of our people and our passion for making beauty more personal.
                            </p>
                        </Fade>
                    </div>

                    <div className="relative grid gap-12 border-l border-champagne/40 pl-8 md:grid-cols-4 md:gap-8 md:border-l-0 md:border-t md:pl-0 md:pt-10">

                        {timeline.map((item, index) => (
                            <Fade
                                as="article"
                                key={item.year}
                                delay={index * 0.12}
                                className="relative"
                            >
                                <span className="absolute -left-[2.55rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-champagne bg-white md:-top-[3.05rem] md:left-0">
                                    <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                                </span>

                                <p className="font-display text-3xl text-champagne sm:text-4xl">
                                    {item.year}
                                </p>

                                <h3 className="mt-4 font-display text-xl leading-snug text-ink sm:text-2xl">
                                    {item.title}
                                </h3>

                                <p className="mt-3 max-w-xs text-sm leading-7 text-ink/60">
                                    {item.description}
                                </p>
                            </Fade>
                        ))}

                    </div>
                </Container>
            </section>

            {/* BRAND VALUES */}
            <section className="bg-[#f6f4f0] py-24 sm:py-28 md:py-36">
                <Container>

                    <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">

                        <div className="lg:sticky lg:top-32 lg:self-start">
                            <Label>The Pearl White Difference</Label>

                            <Lines
                                lines={["Thoughtful care.", "Beautifully personal."]}
                                italicLast
                                className="max-w-md text-[2.7rem] leading-[1.08] sm:text-5xl"
                            />

                            <Fade className="mt-6 max-w-sm text-sm leading-7 text-ink/60">
                                <p>
                                    Every detail matters. These are the principles that shape how we welcome, care for and serve every client.
                                </p>
                            </Fade>

                            <Fade delay={0.2} className="mt-8 hidden lg:block">
                                <Img
                                    src={img.hair1}
                                    alt="Professional hair styling at Pearl White"
                                    className="aspect-[5/4] max-w-sm rounded-[1.5rem]"
                                    parallax
                                />
                            </Fade>
                        </div>

                        <div className="divide-y divide-ink/10 border-y border-ink/10">
                            {values.map((value, index) => {
                                const Icon = value.icon;

                                return (
                                    <Fade
                                        as="article"
                                        key={value.number}
                                        delay={index * 0.08}
                                        className="group grid gap-5 py-8 sm:grid-cols-[55px_1fr] sm:gap-8 sm:py-10"
                                    >
                                        <span className="font-display text-xl text-champagne">
                                            {value.number}
                                        </span>

                                        <div className="flex items-start gap-5">
                                            <Icon
                                                size={29}
                                                strokeWidth={1.2}
                                                className="mt-1 shrink-0 text-ink/55 transition-colors duration-300 group-hover:text-champagne"
                                            />

                                            <div>
                                                <h3 className="font-display text-2xl text-ink sm:text-3xl">
                                                    {value.title}
                                                </h3>

                                                <p className="mt-3 max-w-lg text-sm leading-7 text-ink/60">
                                                    {value.description}
                                                </p>
                                            </div>
                                        </div>
                                    </Fade>
                                );
                            })}
                        </div>
                    </div>
                </Container>
            </section>

            {/* STUDIO LOCATIONS */}
            <section className="py-24 sm:py-28 md:py-36">
                <Container>

                    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <Label>Visit Pearl White</Label>

                            <Lines
                                lines={["Beauty, closer to you."]}
                                italicLast
                                className="text-[2.7rem] leading-[1.08] sm:text-5xl"
                            />
                        </div>

                        <Fade className="max-w-sm text-sm leading-7 text-ink/60">
                            <p>
                                Find your Pearl White experience at one of our studio locations.
                            </p>
                        </Fade>
                    </div>

                    <div className="grid gap-0 border-y border-ink/10 md:grid-cols-3 md:divide-x md:divide-ink/10">
                        {branches.map((branch, index) => (
                            <Fade
                                key={branch.id}
                                delay={index * 0.1}
                                className="group relative py-9 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
                            >
                                <div className="mb-7 flex items-center justify-between">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                                        Studio 0{index + 1}
                                    </span>

                                    <ArrowUpRight
                                        size={17}
                                        className="text-ink/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne"
                                    />
                                </div>

                                <h3 className="font-display text-3xl text-ink sm:text-4xl">
                                    {branch.city}
                                </h3>

                                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.17em] text-ink/50">
                                    {branch.tag}
                                </p>

                                <p className="mt-5 max-w-xs text-sm leading-7 text-ink/60">
                                    {branch.address}
                                </p>
                            </Fade>
                        ))}
                    </div>

                </Container>
            </section>

            {/* FINAL CTA */}
            <CTA
                lines={["Your beauty.", "Your moment."]}
                text="Discover a beauty experience shaped around you. We look forward to welcoming you to Pearl White."
                image={img.hair1}
            />
        </>
    );
}
