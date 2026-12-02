import { useState } from "react";
import { Droplets, Leaf, ShieldCheck, Infinity as Inf } from "lucide-react";
import { Seo, Img, Lines, Fade, Label, Container, Btn } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { extensionTypes, shades } from "../data/services";
import { img } from "../data/images";

const adv = [[Droplets, "100% original human hair", "Real hair for a real look and feel."], [Leaf, "Natural texture and shine", "Blends with your own hair."],
    [ShieldCheck, "Safe and damage-free", "Applied gently by trained stylists."], [Inf, "Reusable and long-lasting", "Quality that lasts and can be worn again."]];

export default function HairExtensions() {
    const [shade, setShade] = useState(3);
    return (
        <>
            <Seo path="/hair-extensions" title="Hair Extensions in Alappuzha & Kochi | Permanent, Clip-in, Wigs | Pearl White"
                description="Premium 100% human hair extensions, clip-ins, ponytail extensions and wigs, fitted by experts at Pearl White Hair Studio." />
            <PageHero crumb="Hair extensions" lines={["Natural length,", "volume and style."]} image={img.hair1}
                text="Premium, 100% original human hair extensions that give you the length, volume and confidence you've always wanted." />

            <section className="overflow-hidden py-20 md:py-32">
                <Container className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div><Label>Extension types</Label><Lines lines={["Choose your", "perfect look."]} className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl" /></div>
                    <p className="hidden text-sm text-ink/50 sm:block">Scroll or drag sideways</p>
                </Container>
                <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-80rem)/2+3rem))]">
                    {extensionTypes.map((e, i) => (
                        <article key={e.title} className="group w-[78vw] shrink-0 snap-center sm:w-[22rem]">
                            <Img src={e.img} alt={e.title} className={`aspect-[3/4] ${i % 2 ? "rounded-b-[8rem] rounded-t-3xl" : "rounded-t-[8rem] rounded-b-3xl"}`} imgClassName="transition-transform duration-[1400ms] group-hover:scale-110" />
                            <h3 className="mt-5 text-2xl">{e.title}</h3><p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink/65">{e.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="rounded-[2.5rem] bg-night py-24 text-white md:rounded-[5rem] md:py-36">
                <Container className="grid items-center gap-14 lg:grid-cols-2">
                    <div>
                        <Label light>Shade matching</Label>
                        <Lines lines={["Extensions that", "blend perfectly."]} className="text-4xl leading-[1.1] sm:text-5xl" />
                        <Fade className="my-6 max-w-md text-white/70"><p>Our stylists match length, texture and tone to your natural hair for a flawless, undetectable finish. Tap a shade to explore.</p></Fade>
                        <Btn to="/contact" variant="light">Consult our experts</Btn>
                    </div>
                    <div>
                        <div className="relative mb-8 h-44 overflow-hidden rounded-[2rem] transition-colors duration-700 sm:h-56" style={{ background: `linear-gradient(110deg, ${shades[shade][1]}, ${shades[(shade + 1) % shades.length][1]})` }}>
                            <p className="absolute bottom-5 left-6 font-display text-3xl">{shades[shade][0]}</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-3 sm:justify-start" role="radiogroup" aria-label="Hair shades">
                            {shades.map(([n, c], i) => (
                                <button key={n} role="radio" aria-checked={shade === i} aria-label={n} onClick={() => setShade(i)} style={{ background: c }}
                                    className={`h-14 w-14 rounded-full ring-offset-4 ring-offset-night transition-all duration-500 ${shade === i ? "scale-110 ring-2 ring-champagne" : "hover:scale-105"}`} />
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="py-24 md:py-36">
                <Container>
                    <Label>The Pearl White advantage</Label>
                    <Lines lines={["Why our extensions", "feel like your own."]} className="mb-14 text-4xl leading-[1.1] sm:text-5xl" />
                    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                        {adv.map(([I, t, d], i) => (
                            <Fade key={t} delay={i * 0.08} className="flex gap-5 border-t border-ink/15 pt-6">
                                <I size={44} strokeWidth={0.9} className="shrink-0 text-champagne" />
                                <div><h3 className="text-2xl">{t}</h3><p className="mt-2 text-ink/65">{d}</p></div>
                            </Fade>
                        ))}
                    </div>
                </Container>
            </section>
            <CTA lines={["Get your", "dream hair today."]} text="Book a consultation for hair extensions and find the perfect look for you." image={img.hair3} />
        </>
    );
}
