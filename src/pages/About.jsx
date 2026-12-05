import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Gem, Leaf, ShieldCheck, Heart, ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import { Seo, Img, Lines, Fade, Label, Marquee, Container, Count, Btn } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { img } from "../data/images";
import { branches } from "../data/siteConfig";

const H2 = "text-[2.7rem] leading-[1.08] tracking-tight sm:text-5xl md:text-[3.7rem]";

const timeline = [
    { year: "2022", title: "Where it began", description: "Pearl White opened its doors in Alappuzha with a simple belief: beauty should always feel personal." },
    { year: "Growing", title: "A growing community", description: "Through trust and word of mouth, we welcomed thousands of clients and became part of their special moments." },
    { year: "Ernakulam", title: "Expanding our presence", description: "Our studio at Oberon Mall brought the Pearl White experience to more clients in the heart of the city." },
    { year: "Sharjah", title: "Beyond borders", description: "Our journey reached Sharjah, extending our beauty experience to clients across the Gulf." },
];

const values = [
    { icon: Gem, title: "Expertise in every detail", description: "Our professionals bring skill, experience and attention to detail to every service." },
    { icon: Leaf, title: "Quality you can trust", description: "We choose trusted premium products with care for your hair, skin and overall wellbeing." },
    { icon: ShieldCheck, title: "Care without compromise", description: "Hygiene, safety and professional standards remain an essential part of every visit." },
    { icon: Heart, title: "Beauty made personal", description: "We listen, understand your preferences and tailor every experience to your individual needs." },
];

const promise = ["Expert hands", "Premium products", "Hygienic and safe", "Personalised care", "Thoughtful details"];

/* ───────── Manifesto: words light up as you scroll ───────── */

const manifesto = "Beauty is not about changing who you are. It is about helping you express yourself with confidence.";

function Word({ children, range, progress }) {
    const opacity = useTransform(progress, range, [0.14, 1]);
    return <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">{children}</motion.span>;
}

function Manifesto() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
    const words = manifesto.split(" ");

    return (
        <section ref={ref} className="bg-[#f6f4f0] py-28 sm:py-36 md:py-44">
            <Container>
                <Sparkles size={26} strokeWidth={1.2} className="mb-8 text-champagne" />
                <p className="max-w-5xl font-display text-[2rem] leading-[1.2] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
                    {words.map((w, i) => (
                        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
                    ))}
                </p>
                <p className="mt-10 text-sm text-ink/50">The belief behind every Pearl White visit.</p>
            </Container>
        </section>
    );
}

/* ───────── Journey timeline: line draws on scroll ───────── */

function Journey() {
    const ref = useRef(null);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });

    return (
        <section className="py-24 sm:py-28 md:py-36">
            <Container>
                <div className="mb-20 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
                    <div>
                        <Label>Our Journey</Label>
                        <Lines lines={["Growing with", "every connection."]} italicLast className="text-[2.7rem] leading-[1.08] sm:text-5xl" />
                    </div>
                    <Fade className="max-w-md text-sm leading-7 text-ink/60 md:justify-self-end">
                        <p>Every milestone represents the trust of our clients, the dedication of our people and our passion for making beauty more personal.</p>
                    </Fade>
                </div>

                <div ref={ref} className="relative grid gap-14 md:grid-cols-4 md:gap-8">
                    <div className="absolute inset-y-0 left-0 w-px bg-champagne/25 md:hidden" />
                    <motion.div style={{ scaleY: p }} className="absolute inset-y-0 left-0 w-px origin-top bg-champagne md:hidden" />
                    <div className="absolute inset-x-0 top-0 hidden h-px bg-champagne/25 md:block" />
                    <motion.div style={{ scaleX: p }} className="absolute inset-x-0 top-0 hidden h-px origin-left bg-champagne md:block" />

                    {timeline.map((t, i) => (
                        <Fade as="article" key={t.year} delay={i * 0.12} className="relative pl-9 md:pl-0 md:pt-12">
                            <span className="absolute left-0 top-1 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border border-champagne bg-white md:top-0 md:translate-x-0 md:-translate-y-1/2">
                                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                            </span>
                            <p className="font-display text-3xl text-champagne sm:text-4xl">{t.year}</p>
                            <h3 className="mt-4 font-display text-xl leading-snug text-ink sm:text-2xl">{t.title}</h3>
                            <p className="mt-3 max-w-xs text-sm leading-7 text-ink/60">{t.description}</p>
                        </Fade>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default function About() {
    return (
        <>
            <Seo
                path="/about"
                title="About Pearl White Hair Studio | Beauty Salon in Alappuzha"
                description="Discover the story of Pearl White Hair Studio. Professional hair, skin, makeup and beauty experiences in Alappuzha, Ernakulam and Sharjah."
            />

            <PageHero
                crumb="About Pearl White"
                lines={["More than beauty.", "A feeling of confidence."]}
                image={img.salon1}
                text="A beauty destination built around expert care, thoughtful experiences and the belief that every person deserves to feel their best."
            />

            {/* STORY */}
            <section className="overflow-hidden py-24 sm:py-28 md:py-36">
                <Container>
                    <div className="grid items-center gap-20 lg:grid-cols-2 lg:gap-24">
                        <div className="relative">
                            <Fade>
                                <div className="relative w-[84%]">
                                    <Img
                                        src={img.salon2}
                                        alt="Pearl White Hair Studio interior and beauty experience"
                                        className="aspect-[4/5] w-full rounded-t-[12rem] rounded-b-[1.5rem] object-cover sm:rounded-t-[16rem]"
                                        parallax
                                    />
                                </div>

                                <div className="absolute -bottom-10 right-0 w-[40%] overflow-hidden rounded-[1.5rem] border-[7px] border-white shadow-xl">
                                    <Img src={img.makeup1} alt="Personalised beauty care" className="aspect-[4/5] w-full" />
                                </div>

                                <div className="absolute right-[4%] top-8 grid h-28 w-28 place-items-center rounded-full bg-[#f3eee6] text-center sm:h-36 sm:w-36">
                                    <span className="spin-slow absolute inset-1.5 rounded-full border border-dashed border-champagne/70" />
                                    <div>
                                        <span className="block font-display text-3xl text-ink sm:text-4xl">2022</span>
                                        <span className="mt-1 block text-[10px] text-ink/55">Our beginning</span>
                                    </div>
                                </div>
                            </Fade>
                        </div>

                        <div className="lg:py-10">
                            <Label>Our Story</Label>
                            <Lines
                                lines={["A passion for beauty.", "A commitment to you."]}
                                italicLast
                                className="max-w-xl text-[2.7rem] leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-[3.7rem]"
                            />

                            <Fade delay={0.2} className="mt-7 max-w-xl space-y-5 text-sm leading-8 text-ink/65 sm:text-base">
                                <p>Pearl White was founded in 2022 with a vision to bring professional, high-quality salon services to Alappuzha.</p>
                                <p>We believe beauty is personal. It is not about changing who you are, but helping you express yourself with confidence. From the smallest detail to a complete transformation, every experience is shaped around your needs.</p>
                                <p>Today, Pearl White continues to grow through the trust of our clients, the dedication of our team and our commitment to thoughtful beauty care.</p>
                            </Fade>

                            <Fade delay={0.35}>
                                <div className="mt-9">
                                    <Btn to="/services" variant="outline" icon={<ArrowUpRight size={16} />}>Explore Our Services</Btn>
                                </div>
                            </Fade>

                            <Fade delay={0.45}>
                                <div className="mt-14 grid grid-cols-3 border-t border-ink/10 pt-8">
                                    {[
                                        [<>2022</>, "Established"],
                                        [<Count to={5000} suffix="+" />, "Happy clients"],
                                        [<>3</>, "Studio locations"],
                                    ].map(([n, t], i) => (
                                        <div key={t} className={i ? "border-l border-ink/10 pl-5 sm:pl-8" : ""}>
                                            <p className="font-display text-3xl text-ink sm:text-5xl">{n}</p>
                                            <p className="mt-2 text-xs text-ink/50">{t}</p>
                                        </div>
                                    ))}
                                </div>
                            </Fade>
                        </div>
                    </div>
                </Container>
            </section>

            <Manifesto />

            {/* MISSION & VISION */}
            <section className="relative overflow-hidden bg-[#1c1e21] text-white">
                <div className="spin-slow pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-dashed border-white/10" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />
                <div className="pointer-events-none absolute -bottom-10 -left-6 select-none font-display text-[clamp(5rem,16vw,14rem)] leading-none tracking-[-0.06em] text-white/[0.03]">
                    Pearl White
                </div>

                <Container className="relative grid gap-16 py-24 sm:py-28 md:grid-cols-2 md:gap-20 md:py-36">
                    <Fade>
                        <Label light>Our Mission</Label>
                        <Lines lines={["Beauty with purpose.", "Care with meaning."]} italicLast className="max-w-lg text-[2.7rem] leading-[1.08] tracking-tight text-white sm:text-5xl" />
                        <p className="mt-7 max-w-md text-sm leading-8 text-white/60 sm:text-base">
                            To deliver safe, high-quality and personalised beauty services that enhance natural beauty and help every client feel confident, comfortable and valued.
                        </p>
                    </Fade>

                    <Fade delay={0.2} className="md:border-l md:border-white/10 md:pl-16">
                        <Label light>Our Vision</Label>
                        <Lines lines={["A name you trust.", "An experience you remember."]} italicLast className="max-w-lg text-[2.7rem] leading-[1.08] tracking-tight text-white sm:text-5xl" />
                        <p className="mt-7 max-w-md text-sm leading-8 text-white/60 sm:text-base">
                            To become a trusted and preferred beauty destination, recognised for professional expertise, genuine care and an exceptional salon experience.
                        </p>
                    </Fade>
                </Container>
            </section>

            <Journey />

            {/* VALUES */}
            <section className="bg-[#f6f4f0] py-24 sm:py-28 md:py-36">
                <Container>
                    <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
                        <div className="lg:sticky lg:top-32 lg:self-start">
                            <Label>The Pearl White Difference</Label>
                            <Lines lines={["Thoughtful care.", "Beautifully personal."]} italicLast className="max-w-md text-[2.7rem] leading-[1.08] sm:text-5xl" />
                            <Fade className="mt-6 max-w-sm text-sm leading-7 text-ink/60">
                                <p>Every detail matters. These are the principles that shape how we welcome, care for and serve every client.</p>
                            </Fade>
                            <Fade delay={0.2} className="mt-8 hidden lg:block">
                                <Img src={img.hair1} alt="Professional hair styling at Pearl White" className="aspect-[5/4] max-w-sm rounded-[1.5rem]" parallax />
                            </Fade>
                        </div>

                        <div className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
                            {values.map(({ icon: Icon, title, description }, i) => (
                                <Fade
                                    as="article"
                                    key={title}
                                    delay={i * 0.08}
                                    className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden bg-[#f6f4f0] p-8 transition-colors duration-500 hover:bg-[#1c1e21] sm:p-10"
                                >
                                    <Icon size={32} strokeWidth={1.1} className="text-champagne transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                                    <div>
                                        <h3 className="font-display text-2xl text-ink transition-colors duration-500 group-hover:text-white sm:text-3xl">{title}</h3>
                                        <p className="mt-3 max-w-xs text-sm leading-7 text-ink/60 transition-colors duration-500 group-hover:text-white/65">{description}</p>
                                    </div>
                                </Fade>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* PROMISE TICKER */}
            <Marquee className="border-b border-ink/10 bg-white py-6 md:py-8">
                {[...promise, ...promise].map((w, i) => (
                    <span key={i} className="flex items-center">
                        <span className={`px-6 font-display text-4xl sm:text-6xl ${i % 2 ? "text-outline text-ink/60" : "text-ink"}`}>{w}</span>
                        <Sparkles size={24} strokeWidth={1.2} className="text-champagne" />
                    </span>
                ))}
            </Marquee>

            {/* LOCATIONS */}
            <section className="py-24 sm:py-28 md:py-36">
                <Container>
                    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <Label>Visit Pearl White</Label>
                            <Lines lines={["Beauty, closer to you."]} italicLast className="text-[2.7rem] leading-[1.08] sm:text-5xl" />
                        </div>
                        <Fade className="max-w-sm text-sm leading-7 text-ink/60">
                            <p>Find your Pearl White experience at one of our studio locations.</p>
                        </Fade>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {branches.map((b, i) => (
                            <Fade key={b.id} delay={i * 0.1}>
                                <Link
                                    to="/contact"
                                    className="group relative block h-full overflow-hidden border border-ink/10 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/60 hover:shadow-xl sm:p-9"
                                >
                                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-champagne transition-transform duration-700 group-hover:scale-x-100" />
                                    <div className="mb-8 flex items-center justify-between">
                                        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f3eee6] text-champagne">
                                            <MapPin size={17} strokeWidth={1.4} />
                                        </span>
                                        <ArrowUpRight size={18} className="text-ink/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne" />
                                    </div>
                                    <h3 className="font-display text-3xl text-ink sm:text-4xl">{b.city}</h3>
                                    {b.tag && <p className="mt-2 text-xs text-ink/50">{b.tag}</p>}
                                    <p className="mt-5 max-w-xs text-sm leading-7 text-ink/60">{b.address}</p>
                                </Link>
                            </Fade>
                        ))}
                    </div>
                </Container>
            </section>

            <CTA
                lines={["Your beauty.", "Your moment."]}
                text="Discover a beauty experience shaped around you. We look forward to welcoming you to Pearl White."
                image={img.hair1}
            />
        </>
    );
}