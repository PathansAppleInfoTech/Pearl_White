import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Check, Sparkles, Leaf, ShieldCheck, Heart } from "lucide-react";
import { Seo, Img, Icon, Lines, Fade, Label, Marquee, Container, Btn, ease } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { skinServices } from "../data/services";
import { img } from "../data/images";

const concerns = [["Deep cleansing", img.skin3], ["Anti-ageing", img.skin2], ["Acne and oil control", img.skin1], ["Brightening and glow", img.spa], ["De-tan and pigmentation", img.skin4], ["Body polishing", img.nails]];

const chips = ["Hydration", "Anti-ageing", "Natural glow"];

const promise = [
    [Leaf, "Premium products", "Trusted formulas chosen with care for your skin."],
    [ShieldCheck, "Hygienic and safe", "Professional standards in every single visit."],
    [Heart, "Personalised plans", "Treatments built around your skin's needs."],
];

export default function SkinBeauty() {
    const { hash } = useLocation();
    const reduce = useReducedMotion();
    const [open, setOpen] = useState(0);
    const [shown, setShown] = useState(0); // last opened item, so the preview never goes blank

    useEffect(() => {
        const i = skinServices.findIndex((s) => `#${s.id}` === hash);
        if (i >= 0) { setOpen(i); setShown(i); }
    }, [hash]);

    const toggle = (i) => {
        const next = open === i ? -1 : i;
        setOpen(next);
        if (next >= 0) setShown(next);
    };

    const cur = skinServices[shown];

    return (
        <>
            <Seo path="/skin-beauty" title="Skin & Beauty Services in Alappuzha | Facial, HydraFacial, Waxing | Pearl White"
                description="Facials, HydraFacial, threading, waxing, manicure, pedicure and body polishing at Pearl White Hair Studio in Alappuzha and Ernakulam." />
            <PageHero crumb="Skin & beauty" lines={["Healthy skin,", "natural glow."]} image={img.skin3}
                text="Advanced skin and beauty treatments that cleanse, rejuvenate and enhance your natural beauty." />

            {/* TREATMENTS */}
            <section className="py-20 md:py-32">
                <Container className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <Label>Treatments</Label>
                        <Lines lines={["Skin and beauty,", "one ritual at a time."]} className="mb-8 text-4xl leading-[1.1] sm:text-5xl" />

                        <div className="relative hidden max-w-md lg:block">
                            <div className="relative aspect-[4/5]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={shown}
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.6, ease }}
                                        className="absolute inset-0 overflow-hidden rounded-t-[12rem] rounded-b-[2rem]"
                                    >
                                        <Img src={cur.img} alt={cur.title} reveal={false} className="h-full w-full" />
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-8 pt-24">
                                            <p className="font-display text-3xl text-white">{cur.title}</p>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            <div className="absolute -right-8 top-28 grid h-24 w-24 place-items-center rounded-full bg-white text-champagne shadow-xl">
                                <span className="spin-slow absolute inset-1.5 rounded-full border border-dashed border-champagne/60" />
                                <Icon name={cur.icon} size={28} />
                            </div>
                        </div>
                    </div>

                    <ul>
                        {skinServices.map((s, i) => {
                            const on = open === i;
                            return (
                                <li key={s.id} id={s.id} className="relative scroll-mt-28 border-t border-ink/15 pl-5 last:border-b">
                                    {on && <motion.span layoutId="skin-bar" transition={{ duration: 0.5, ease }} className="absolute left-0 top-0 h-full w-0.5 bg-champagne" />}

                                    <button type="button" onClick={() => toggle(i)} aria-expanded={on} className="group flex w-full items-center gap-5 py-7 text-left">
                                        <Icon name={s.icon} size={30} className={`shrink-0 transition-all duration-500 ${on ? "scale-110 text-champagne" : "text-champagne/70 group-hover:text-champagne"}`} />
                                        <span className={`flex-1 font-display text-2xl transition-all duration-500 sm:text-3xl ${on ? "translate-x-1 text-ink" : "text-ink/60 group-hover:text-ink"}`}>{s.title}</span>
                                        <span className={`grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-all duration-500 ${on ? "rotate-45 bg-ink text-white" : "group-hover:border-ink"}`}><Plus size={18} /></span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden">
                                                <div className="grid gap-6 pb-9 sm:grid-cols-[1fr_11rem] sm:pl-14">
                                                    <div>
                                                        <p className="max-w-md leading-relaxed text-ink/70">{s.text}</p>
                                                        <ul className="mt-5 space-y-2.5">
                                                            {s.points.map((p, k) => (
                                                                <motion.li key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.07, duration: 0.45 }} className="flex items-center gap-3 text-sm">
                                                                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-champagne/15 text-champagne"><Check size={12} strokeWidth={2.2} /></span>
                                                                    {p}
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                        <div className="mt-7"><Btn to="/contact" variant="solid">Book this service</Btn></div>
                                                    </div>
                                                    <img src={s.img} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover lg:hidden" onError={(e) => (e.currentTarget.style.display = "none")} />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>
                </Container>
            </section>

            {/* TICKER of your treatments */}
            <section className="overflow-hidden bg-night py-10 text-white">
                <Marquee>
                    {skinServices.map((s) => (
                        <span key={s.id} className="flex items-center gap-8 pr-8 font-display text-3xl sm:text-4xl">
                            {s.title}<Sparkles size={22} strokeWidth={1.2} className="text-champagne" />
                        </span>
                    ))}
                </Marquee>
            </section>

            {/* CONCERNS — images grow on hover */}
            <section className="bg-pearl py-24 md:py-36">
                <Container>
                    <Label>Concerns we care for</Label>
                    <p className="font-display text-4xl leading-[1.5] sm:text-6xl sm:leading-[1.45]">
                        {concerns.map(([t, src], i) => (
                            <Fade as="span" key={t} delay={i * 0.06} className="group mr-3 inline cursor-default">
                                <span className={`transition-colors duration-500 group-hover:text-champagne ${i % 2 ? "text-ink/40" : ""}`}>{t}</span>{" "}
                                <img src={src} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")}
                                    className="mx-1 inline-block h-9 w-20 rounded-full object-cover align-middle transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:h-14 sm:w-32 sm:group-hover:w-56" />{" "}
                            </Fade>
                        ))}
                    </p>
                </Container>
            </section>

            {/* EXPERT CARE */}
            <section className="py-24 md:py-36">
                <Container className="relative grid items-center lg:grid-cols-12">
                    <div className="relative lg:col-span-7">
                        <Img src={img.skin2} alt="Calming facial massage" parallax className="aspect-[4/3] rounded-[2.5rem]" />
                        {chips.map((c, i) => (
                            <motion.span
                                key={c}
                                animate={reduce ? undefined : { y: [0, -9, 0] }}
                                transition={{ duration: 5 + i * 1.2, repeat: Infinity, ease: "easeInOut" }}
                                className={`absolute rounded-full border border-white/50 bg-white/25 px-4 py-2 text-xs font-medium text-white backdrop-blur-md ${["left-6 top-6", "right-8 top-[22%]", "left-10 top-[46%]"][i]}`}
                            >
                                {c}
                            </motion.span>
                        ))}
                    </div>

                    <div className="relative -mt-12 rounded-[2rem] bg-white p-8 shadow-[0_40px_80px_-30px_rgba(37,40,44,.3)] sm:mx-8 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:p-12">
                        <Label>Expert care</Label>
                        <Lines lines={["Personalised skin care", "for every skin type."]} className="text-3xl leading-tight sm:text-4xl" />
                        <Fade className="my-5 text-ink/70"><p>Hydration, anti-ageing, acne control or a natural glow: we build a customised treatment plan around your skin's needs.</p></Fade>
                        <Btn to="/contact" variant="outline">Plan my skin care</Btn>
                    </div>
                </Container>
            </section>

            {/* PROMISE */}
            <section className="bg-pearl pb-24 pt-4 md:pb-32">
                <Container>
                    <div className="grid gap-4 md:grid-cols-3">
                        {promise.map(([I, t, d], i) => (
                            <Fade key={t} delay={i * 0.1}>
                                <div className="group h-full rounded-[1.5rem] border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/60 hover:shadow-xl">
                                    <span className="grid h-12 w-12 place-items-center rounded-full bg-champagne/10 text-champagne transition-colors duration-500 group-hover:bg-champagne group-hover:text-white">
                                        <I size={20} strokeWidth={1.4} />
                                    </span>
                                    <h3 className="mt-6 font-display text-2xl text-ink">{t}</h3>
                                    <p className="mt-2 text-sm leading-7 text-ink/60">{d}</p>
                                </div>
                            </Fade>
                        ))}
                    </div>
                </Container>
            </section>

            <CTA lines={["Ready for", "a skin refresh?"]} text="Book your skin and beauty appointment and experience expert care, visible results and lasting confidence." image={img.skin1} />
        </>
    );
}