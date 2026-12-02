import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Camera, Users, Sparkles, ShieldCheck } from "lucide-react";
import { Seo, Container, Count, Fade } from "../lib/ui";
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

export default function Gallery() {
    const [cat, setCat] = useState("All");
    const [view, setView] = useState(null);
    const list = items.filter((x) => cat === "All" || x[0] === cat);
    useEffect(() => {
        if (!view) return;
        window.lenis?.stop();
        const k = (e) => e.key === "Escape" && setView(null);
        window.addEventListener("keydown", k);
        return () => { window.lenis?.start(); window.removeEventListener("keydown", k); };
    }, [view]);
    return (
        <>
            <Seo path="/gallery" title="Gallery | Hair, Skin, Extensions & Makeup Transformations | Pearl White"
                description="Browse real hair, skin, hair extension and bridal makeup transformations from Pearl White Hair Studio." />
            <PageHero crumb="Gallery" lines={["Real transformations,", "real beauty."]} image={img.hair2}
                text="Explore our work and see the results of our hair, skin, beauty, extensions and makeup services." />

            <section className="py-16 md:py-24">
                <Container>
                    <div className="no-scrollbar mb-12 flex gap-3 overflow-x-auto pb-2 sm:justify-center" role="tablist">
                        {cats.map((c) => (
                            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                                className={`shrink-0 rounded-full border px-6 py-2.5 text-sm transition-all duration-500 ${cat === c ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>{c}</button>
                        ))}
                    </div>
                    <motion.div layout className="columns-2 gap-4 lg:columns-3">
                        <AnimatePresence mode="popLayout">
                            {list.map(([c, src, r], i) => (
                                <motion.button layout key={src + i} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} onClick={() => setView(src)} aria-label={`Open ${c} photo`}
                                    className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-mist">
                                    <img src={src} alt={`${c} work by Pearl White`} loading="lazy" onError={(e) => (e.currentTarget.style.opacity = 0)}
                                        className={`${r} w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105`} />
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </Container>
            </section>

            <section className="pb-24">
                <Container className="grid grid-cols-2 gap-y-10 border-y border-ink/10 py-12 md:grid-cols-4">
                    {[[Camera, <Count key="a" to={5000} suffix="+" />, "Transformations"], [Users, "Happy", "Clients"], [Sparkles, "Expert", "Professionals"], [ShieldCheck, "Premium", "Care and products"]].map(([I, a, b]) => (
                        <Fade key={b} className="flex items-center justify-center gap-4"><I size={34} strokeWidth={1} className="text-champagne" />
                            <div><p className="font-display text-2xl">{a}</p><p className="text-sm text-ink/60">{b}</p></div></Fade>
                    ))}
                </Container>
            </section>

            <AnimatePresence>
                {view && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setView(null)} role="dialog" aria-modal="true"
                        className="fixed inset-0 z-[60] grid place-items-center bg-night/90 p-4 backdrop-blur-sm">
                        <button aria-label="Close" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-ink"><X /></button>
                        <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} src={view} alt="" className="max-h-[88vh] max-w-full rounded-3xl object-contain" />
                    </motion.div>
                )}
            </AnimatePresence>
            <CTA variant="image" image={img.salon2} lines={["Ready for your own", "transformation?"]} text="Book your appointment today and experience the Pearl White difference." />
        </>
    );
}
