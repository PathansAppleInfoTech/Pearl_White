import { Check } from "lucide-react";
import { Seo, Img, Icon, Lines, Fade, Label, Marquee, Container, Btn } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { hairServices } from "../data/services";
import { img } from "../data/images";

const steps = [["Consult", "We listen to your goals and hair history."], ["Analyse", "Hair and scalp are checked before any product is chosen."],
    ["Treat", "Your service is carried out with premium, safe formulas."], ["Style and care", "A finishing style and a simple home-care routine."]];

export default function HairServices() {
    return (
        <>
            <Seo path="/hair-services" title="Hair Services in Alappuzha | Straightening, Smoothening, Botox & Colour | Pearl White"
                description="Professional hair straightening, smoothening, hair botox, colouring, haircut and hair spa in Alappuzha and Ernakulam at Pearl White Hair Studio." />
            <PageHero crumb="Hair services" lines={["Professional hair care,", "tailored to you."]} image={img.hair2}
                text="From sleek straightening to rich colour and deep repair, every service starts with a proper consultation." />

            <section className="py-20 md:py-32">
                <Container className="space-y-24 md:space-y-36">
                    {hairServices.map((s, i) => (
                        <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-20">
                            <Img src={s.img} alt={s.title} parallax
                                className={`aspect-[4/5] ${i % 2 ? "md:order-2 rounded-t-[10rem] rounded-b-[2rem]" : "rounded-b-[10rem] rounded-t-[2rem]"}`} />
                            <div>
                                <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-pearl text-champagne"><Icon name={s.icon} size={26} /></span>
                                <Lines lines={[s.title]} className="text-4xl leading-tight sm:text-5xl" />
                                <Fade delay={0.15} className="mt-5 max-w-md leading-relaxed text-ink/70"><p>{s.text}</p></Fade>
                                <ul className="mt-6 space-y-3">
                                    {s.points.map((p) => <li key={p} className="flex items-center gap-3 text-sm"><Check size={16} className="text-champagne" />{p}</li>)}
                                </ul>
                                <div className="mt-8"><Btn to="/contact" variant="outline">Book this service</Btn></div>
                            </div>
                        </article>
                    ))}
                </Container>
            </section>

            <section className="bg-night py-10 text-white">
                <Marquee>
                    {["Hair cut and styling", "Coloring and highlights", "Straightening", "Smoothening", "Hair fall treatment", "Hair spa", "Volumizing and texturizing"].map((t) => (
                        <span key={t} className="flex items-center gap-8 pr-8 font-display text-3xl sm:text-4xl">{t}<span className="h-2 w-2 rounded-full bg-champagne" /></span>
                    ))}
                </Marquee>
            </section>

            <section className="py-24 md:py-36">
                <Container>
                    <Label>Our process</Label>
                    <Lines lines={["Care that starts with", "understanding your hair."]} className="mb-16 text-4xl leading-[1.1] sm:text-5xl" />
                    <ol className="grid gap-10 md:grid-cols-4">
                        {steps.map(([t, d], i) => (
                            <Fade as="li" key={t} delay={i * 0.1} className="relative">
                                <span className="font-display text-7xl text-outline text-champagne">{i + 1}</span>
                                <h3 className="mt-2 text-2xl">{t}</h3><p className="mt-2 text-sm leading-relaxed text-ink/65">{d}</p>
                            </Fade>
                        ))}
                    </ol>
                </Container>
            </section>
            <CTA lines={["Book your", "hair appointment."]} text="Professional care, relaxing ambience and results you'll love." image={img.hair5} />
        </>
    );
}
