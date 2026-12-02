import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { Seo, Img, Icon, Lines, Fade, Label, Container, Btn, ease } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { skinServices } from "../data/services";
import { img } from "../data/images";

const concerns = [["Deep cleansing", img.skin3], ["Anti-ageing", img.skin2], ["Acne and oil control", img.skin1], ["Brightening and glow", img.spa], ["De-tan and pigmentation", img.skin4], ["Body polishing", img.nails]];

export default function SkinBeauty() {
    const { hash } = useLocation();
    const [open, setOpen] = useState(0);
    useEffect(() => {
        const i = skinServices.findIndex((s) => `#${s.id}` === hash);
        if (i >= 0) setOpen(i);
    }, [hash]);
    return (
        <>
            <Seo path="/skin-beauty" title="Skin & Beauty Services in Alappuzha | Facial, HydraFacial, Waxing | Pearl White"
                description="Facials, HydraFacial, threading, waxing, manicure, pedicure and body polishing at Pearl White Hair Studio in Alappuzha and Ernakulam." />
            <PageHero crumb="Skin & beauty" lines={["Healthy skin,", "natural glow."]} image={img.skin3}
                text="Advanced skin and beauty treatments that cleanse, rejuvenate and enhance your natural beauty." />

            <section className="py-20 md:py-32">
                <Container className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <Label>Treatments</Label>
                        <Lines lines={["Skin and beauty,", "one ritual at a time."]} className="mb-8 text-4xl leading-[1.1] sm:text-5xl" />
                        <div className="relative hidden aspect-[4/5] max-w-md lg:block">
                            <AnimatePresence mode="wait">
                                <motion.div key={open} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-0">
                                    <Img src={skinServices[open].img} alt={skinServices[open].title} reveal={false} className="h-full w-full rounded-t-[12rem] rounded-b-[2rem]" />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                    <ul>
                        {skinServices.map((s, i) => {
                            const on = open === i;
                            return (
                                <li key={s.id} id={s.id} className="scroll-mt-28 border-t border-ink/15 last:border-b">
                                    <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center gap-5 py-7 text-left">
                                        <Icon name={s.icon} size={30} className="shrink-0 text-champagne" />
                                        <span className="flex-1 font-display text-2xl sm:text-3xl">{s.title}</span>
                                        <span className={`grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-all duration-500 ${on ? "rotate-45 bg-ink text-white" : ""}`}><Plus size={18} /></span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden">
                                                <div className="grid gap-6 pb-9 sm:grid-cols-[1fr_11rem] sm:pl-14">
                                                    <div>
                                                        <p className="max-w-md leading-relaxed text-ink/70">{s.text}</p>
                                                        <ul className="mt-5 space-y-2.5">{s.points.map((p) => <li key={p} className="flex items-center gap-3 text-sm"><Check size={15} className="text-champagne" />{p}</li>)}</ul>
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

            <section className="bg-pearl py-24 md:py-36">
                <Container>
                    <Label>Concerns we care for</Label>
                    <p className="font-display text-4xl leading-[1.5] sm:text-6xl sm:leading-[1.45]">
                        {concerns.map(([t, src], i) => (
                            <Fade as="span" key={t} delay={i * 0.06} className="mr-3 inline">
                                <span className={i % 2 ? "text-ink/40" : ""}>{t}</span>{" "}
                                <img src={src} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")}
                                    className="mx-1 inline-block h-9 w-20 rounded-full object-cover align-middle sm:h-14 sm:w-32" />{" "}
                            </Fade>
                        ))}
                    </p>
                </Container>
            </section>

            <section className="py-24 md:py-36">
                <Container className="relative grid items-center lg:grid-cols-12">
                    <Img src={img.skin2} alt="Calming facial massage" parallax className="aspect-[4/3] rounded-[2.5rem] lg:col-span-7" />
                    <div className="relative -mt-12 rounded-[2rem] bg-white p-8 shadow-[0_40px_80px_-30px_rgba(37,40,44,.3)] sm:mx-8 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:p-12">
                        <Label>Expert care</Label>
                        <Lines lines={["Personalised skin care", "for every skin type."]} className="text-3xl leading-tight sm:text-4xl" />
                        <Fade className="my-5 text-ink/70"><p>Hydration, anti-ageing, acne control or a natural glow: we build a customised treatment plan around your skin's needs.</p></Fade>
                        <Btn to="/contact" variant="outline">Plan my skin care</Btn>
                    </div>
                </Container>
            </section>
            <CTA lines={["Ready for", "a skin refresh?"]} text="Book your skin and beauty appointment and experience expert care, visible results and lasting confidence." image={img.skin1} />
        </>
    );
}
