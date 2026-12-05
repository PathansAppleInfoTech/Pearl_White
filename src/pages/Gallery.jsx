import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Camera, Users, Sparkles, ShieldCheck, ZoomIn, ArrowLeft, ArrowRight } from "lucide-react";
import { Seo, Container, Count, Fade, Label, Lines } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { img } from "../data/images";

const cats = ["All", "Hair", "Skin & Beauty", "Extensions", "Makeup"];
const items = [
    ["Hair", img.hair1, "aspect-[3/4]"], ["Makeup", img.bride, "aspect-[4/5]"], ["Extensions", img.hair3, "aspect-square"],
    ["Skin & Beauty", img.skin3, "aspect-[4/5]"], ["Hair", img.hair2, "aspect-[3/4]"], ["Makeup", img.makeup1, "aspect-[3/4]"],
    ["Skin & Beauty", img.skin2, "aspect-square"], ["Hair", img.hair4, "aspect-[4/5]"], ["Extensions", img.hair5, "aspect-[3/4]"],
    ["Makeup", img.makeup3, "aspect-square"], ["Skin & Beauty", img.nails, "aspect-[4/5]"], ["Makeup", img.makeup4, "aspect-[3/4]"],
];

const ease = [0.22, 1, 0.36, 1];
const countOf = (c) => (c === "All" ? items.length : items.filter((x) => x[0] === c).length);

export default function Gallery() {
    const [cat, setCat] = useState("All");
    const [view, setView] = useState(null); // index within the filtered list
    const list = items.filter((x) => cat === "All" || x[0] === cat);
    const open = view !== null;
    const step = (d) => setView((v) => (v + d + list.length) % list.length);

    useEffect(() => {
        if (!open) return;
        window.lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const k = (e) => {
            if (e.key === "Escape") setView(null);
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        window.addEventListener("keydown", k);
        return () => {
            window.lenis?.start();
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", k);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, list.length]);

    const current = open ? list[view] : null;

    return (
        <>
            <Seo path="/gallery" title="Gallery | Hair, Skin, Extensions & Makeup Transformations | Pearl White"
                description="Browse real hair, skin, hair extension and bridal makeup transformations from Pearl White Hair Studio." />
            <PageHero crumb="Gallery" lines={["Real transformations,", "real beauty."]} image={img.hair2}
                text="Explore our work and see the results of our hair, skin, beauty, extensions and makeup services." />

            <section className="py-16 md:py-24">
                <Container>
                    <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <Label>The portfolio</Label>
                            <Lines lines={["A closer look", "at our work."]} className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl" />
                        </div>
                        <p className="text-sm text-ink/55">{list.length} moments · tap any photo to view</p>
                    </div>

                    <div className="no-scrollbar mb-12 flex gap-2 overflow-x-auto pb-2" role="tablist">
                        {cats.map((c) => {
                            const on = cat === c;
                            return (
                                <button key={c} role="tab" aria-selected={on} onClick={() => setCat(c)}
                                    className={`relative isolate shrink-0 rounded-full border px-6 py-2.5 text-sm transition-colors duration-500 ${on ? "border-ink text-white" : "border-ink/20 text-ink/70 hover:border-ink hover:text-ink"}`}>
                                    {on && <motion.span layoutId="gal-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full bg-ink" />}
                                    {c}
                                    <sup className={`ml-1.5 text-[10px] ${on ? "text-white/60" : "text-ink/35"}`}>{countOf(c)}</sup>
                                </button>
                            );
                        })}
                    </div>

                    <motion.div layout className="columns-2 gap-4 lg:columns-3">
                        <AnimatePresence mode="popLayout">
                            {list.map(([c, src, r], i) => (
                                <motion.button layout key={src + i} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                                    transition={{ duration: 0.6, ease, delay: Math.min(i, 8) * 0.04 }} onClick={() => setView(i)} aria-label={`Open ${c} photo`}
                                    className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-mist">
                                    <img src={src} alt={`${c} work by Pearl White`} loading="lazy" onError={(e) => (e.currentTarget.style.opacity = 0)}
                                        className={`${r} w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105`} />
                                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:opacity-100" />
                                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white opacity-0 transition-all duration-500 group-hover:opacity-100 max-lg:opacity-100 sm:p-5">
                                        <span className="text-xs sm:text-sm">{c}</span>
                                        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink"><ZoomIn size={15} /></span>
                                    </span>
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </Container>
            </section>

            <section className="pb-24">
                <Container>
                    <div className="relative grid grid-cols-2 gap-y-10 overflow-hidden rounded-[2.5rem] bg-night px-6 py-14 text-white md:grid-cols-4 md:px-10">
                        <div className="spin-slow pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-dashed border-white/10" />
                        {[[Camera, <Count key="a" to={5000} suffix="+" />, "Transformations"], [Users, "Happy", "Clients"], [Sparkles, "Expert", "Professionals"], [ShieldCheck, "Premium", "Care and products"]].map(([I, a, b]) => (
                            <Fade key={b} className="relative flex items-center justify-center gap-4">
                                <I size={34} strokeWidth={1} className="text-champagne" />
                                <div><p className="font-display text-2xl">{a}</p><p className="text-sm text-white/60">{b}</p></div>
                            </Fade>
                        ))}
                    </div>
                </Container>
            </section>

            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setView(null)} role="dialog" aria-modal="true"
                        className="fixed inset-0 z-[60] grid place-items-center bg-night/95 p-4 backdrop-blur-sm">
                        <button aria-label="Close" onClick={() => setView(null)} className="absolute right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition hover:bg-champagne-soft"><X /></button>

                        {list.length > 1 && (
                            <>
                                <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink sm:left-8"><ArrowLeft size={20} /></button>
                                <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink sm:right-8"><ArrowRight size={20} /></button>
                            </>
                        )}

                        <AnimatePresence mode="wait">
                            <motion.img
                                key={current[1] + view}
                                src={current[1]}
                                alt={`${current[0]} work by Pearl White`}
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.4, ease }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.25}
                                onDragEnd={(_, info) => { if (info.offset.x < -80) step(1); else if (info.offset.x > 80) step(-1); }}
                                onClick={(e) => e.stopPropagation()}
                                className="max-h-[82vh] max-w-full cursor-grab rounded-3xl object-contain active:cursor-grabbing"
                            />
                        </AnimatePresence>

                        <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-4 text-xs text-white/70">
                            <span>{current[0]}</span>
                            <span className="h-3 w-px bg-white/30" />
                            <span className="tabular-nums">{view + 1} / {list.length}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <CTA image={img.salon2} lines={["Ready for your own", "transformation?"]} text="Book your appointment today and experience the Pearl White difference." />
        </>
    );
}