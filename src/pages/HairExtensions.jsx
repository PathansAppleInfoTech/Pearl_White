import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Droplets, Leaf, ShieldCheck, Infinity as Inf, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Seo, Img, Lines, Fade, Label, Container, Btn, Count } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { extensionTypes } from "../data/services";
import { img } from "../data/images";

const adv = [
    [Droplets, "100% pure, organic human hair", "Real hair for a real look and feel."],
    [Leaf, "Natural texture and shine", "Blends with your own hair."],
    [ShieldCheck, "Safe and damage-free", "Applied gently by trained stylists."],
    [Inf, "Reusable and long-lasting", "Quality that lasts and can be worn again."],
];

const journey = [
    ["Consult", "Tell us the length, volume and look you want. We recommend the extension type that suits you."],
    ["Fit", "Your extensions are applied gently by trained stylists for a natural, comfortable finish."],
    ["Style and care", "A finishing style and simple guidance to keep your hair looking beautiful for longer."],
];

/* ───────── Natural black: a surface that catches the light as you move ───────── */

function Shine() {
    const x = useMotionValue(30);
    const y = useMotionValue(35);
    const sx = useSpring(x, { stiffness: 110, damping: 22 });
    const sy = useSpring(y, { stiffness: 110, damping: 22 });
    const glow = useMotionTemplate`radial-gradient(460px circle at ${sx}% ${sy}%, rgba(230,216,193,.42), rgba(191,162,122,.12) 38%, transparent 66%)`;

    const move = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width) * 100);
        y.set(((e.clientY - r.top) / r.height) * 100);
    };

    return (
        <div onPointerMove={move} className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[2rem] bg-[#070708] ring-1 ring-white/10 sm:aspect-[5/4]">
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "repeating-linear-gradient(98deg, rgba(255,255,255,.07) 0 1px, transparent 1px 6px), repeating-linear-gradient(104deg, rgba(255,255,255,.035) 0 1px, transparent 1px 13px), linear-gradient(160deg,#151517,#030303)",
                }}
            />
            <motion.div className="absolute inset-0 mix-blend-screen" style={{ background: glow }} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
                <div>
                    <p className="font-display text-4xl text-white sm:text-5xl">Natural black</p>
                    <p className="mt-2 text-xs text-white/55">Glide across to catch the light</p>
                </div>
                <span className="rounded-full border border-white/25 px-4 py-2 text-xs text-white/80 backdrop-blur-sm">Our signature shade</span>
            </div>
        </div>
    );
}

export default function HairExtensions() {
    const rail = useRef(null);
    const [prog, setProg] = useState(0);

    const onScroll = () => {
        const el = rail.current;
        const max = el.scrollWidth - el.clientWidth;
        setProg(max > 0 ? el.scrollLeft / max : 0);
    };
    const go = (d) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });

    return (
        <>
            <Seo path="/hair-extensions" title="Hair Extensions in Alappuzha & Kochi | Permanent, Clip-in, Wigs | Pearl White"
                description="Premium 100% pure, organic human hair extensions in natural black, fitted by experts at Pearl White Hair Studio." />
            <PageHero crumb="Hair extensions" lines={["Natural length,", "volume and style."]} image={img.hair1}
                text="Premium, 100% pure and organic human hair extensions in natural black, for the length, volume and confidence you've always wanted." />

            {/* SIGNATURE BAND */}
            <section className="border-b border-ink/10 bg-white py-14 md:py-20">
                <Container>
                    <div className="grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
                        <Fade className="md:pr-10">
                            <p className="font-display text-6xl tracking-[-0.04em] text-ink sm:text-7xl"><Count to={100} suffix="%" /></p>
                            <p className="mt-3 text-sm font-medium text-ink">Pure human hair</p>
                            <p className="mt-1 text-sm text-ink/55">Real hair, never synthetic.</p>
                        </Fade>
                        <Fade delay={0.1} className="md:px-10">
                            <p className="font-display text-6xl tracking-[-0.04em] text-ink sm:text-7xl">Organic</p>
                            <p className="mt-3 text-sm font-medium text-ink">Natural at its core</p>
                            <p className="mt-1 text-sm text-ink/55">Soft, natural texture you can feel.</p>
                        </Fade>
                        <Fade delay={0.2} className="md:pl-10">
                            <p className="flex items-center gap-4 font-display text-6xl tracking-[-0.04em] text-ink sm:text-7xl">
                                Black <span className="h-9 w-9 rounded-full bg-[#0a0a0b] ring-2 ring-champagne ring-offset-4 sm:h-11 sm:w-11" />
                            </p>
                            <p className="mt-3 text-sm font-medium text-ink">One signature shade</p>
                            <p className="mt-1 text-sm text-ink/55">Natural black, done beautifully.</p>
                        </Fade>
                    </div>
                </Container>
            </section>

            {/* EXTENSION TYPES */}
            <section className="overflow-hidden py-20 md:py-32">
                <Container className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <Label>Extension types</Label>
                        <Lines lines={["Choose your", "perfect look."]} className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl" />
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="hidden h-px w-28 bg-ink/15 sm:block">
                            <div className="h-full bg-champagne transition-[width] duration-300" style={{ width: `${15 + prog * 85}%` }} />
                        </div>
                        <button type="button" onClick={() => go(-1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white"><ArrowLeft size={18} strokeWidth={1.5} /></button>
                        <button type="button" onClick={() => go(1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white"><ArrowRight size={18} strokeWidth={1.5} /></button>
                    </div>
                </Container>

                <div ref={rail} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]">
                    {extensionTypes.map((e, i) => (
                        <article key={e.title} className="group w-[78vw] shrink-0 snap-center sm:w-[22rem]">
                            <Img src={e.img} alt={e.title} className={`aspect-[3/4] ${i % 2 ? "rounded-b-[8rem] rounded-t-3xl" : "rounded-t-[8rem] rounded-b-3xl"}`} imgClassName="transition-transform duration-[1400ms] group-hover:scale-110" />
                            <h3 className="mt-5 text-2xl">{e.title}</h3>
                            <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink/65">{e.text}</p>
                            <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-ink transition-all duration-300 group-hover:gap-4 group-hover:text-champagne">
                                Enquire <ArrowUpRight size={14} />
                            </Link>
                        </article>
                    ))}
                </div>
            </section>

            {/* NATURAL BLACK */}
            <section className="relative overflow-hidden rounded-[2.5rem] bg-night py-24 text-white md:rounded-[5rem] md:py-36">
                <div className="spin-slow pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full border border-dashed border-white/10" />
                <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <Label light>Our signature shade</Label>
                        <Lines lines={["One shade,", "done beautifully."]} className="text-4xl leading-[1.1] sm:text-5xl lg:text-6xl" />
                        <Fade className="my-6 max-w-md space-y-4 text-white/70">
                            <p>We work with natural black human hair only, chosen for its depth, its natural shine and the way it moves with you.</p>
                            <p>Not sure if it's the right fit for your hair? Our stylists will advise you in a personal consultation.</p>
                        </Fade>
                        <Btn to="/contact" variant="light">Consult our experts</Btn>
                    </div>
                    <Fade delay={0.15}><Shine /></Fade>
                </Container>
            </section>

            {/* ADVANTAGES */}
            <section className="py-24 md:py-36">
                <Container>
                    <Label>The Pearl White advantage</Label>
                    <Lines lines={["Why our extensions", "feel like your own."]} className="mb-14 text-4xl leading-[1.1] sm:text-5xl" />
                    <div className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
                        {adv.map(([I, t, d], i) => (
                            <Fade key={t} delay={i * 0.08} className="group flex min-h-[220px] flex-col justify-between bg-white p-8 transition-colors duration-500 hover:bg-pearl sm:p-10">
                                <I size={44} strokeWidth={0.9} className="text-champagne transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                                <div>
                                    <h3 className="text-2xl">{t}</h3>
                                    <p className="mt-2 text-ink/65">{d}</p>
                                </div>
                            </Fade>
                        ))}
                    </div>
                </Container>
            </section>

            {/* JOURNEY */}
            <section className="bg-pearl py-24 md:py-32">
                <Container>
                    <Label>How it works</Label>
                    <Lines lines={["From first chat", "to finished look."]} className="mb-14 text-4xl leading-[1.1] sm:text-5xl" />
                    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
                        {journey.map(([t, d], i) => (
                            <Fade as="li" key={t} delay={i * 0.12} className="group border-t border-ink/15 pt-7">
                                <span className="font-display text-7xl text-outline text-champagne transition-colors duration-500 group-hover:text-champagne/20">{i + 1}</span>
                                <h3 className="mt-3 text-2xl">{t}</h3>
                                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{d}</p>
                            </Fade>
                        ))}
                    </ol>
                </Container>
            </section>

            <CTA lines={["Get your", "dream hair today."]} text="Book a consultation for hair extensions and find the perfect look for you." image={img.hair3} />
        </>
    );
}