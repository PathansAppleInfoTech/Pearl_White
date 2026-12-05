import { Link } from "react-router-dom";
import { ArrowUpRight, Brush } from "lucide-react";
import { Seo, Img, Icon, Lines, Fade, Label, Container, Btn } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { makeupLooks } from "../data/services";
import { img } from "../data/images";

const expertise = [["Gem", "Bridal"], ["Heart", "Engagement"], ["Wine", "Party"], ["CalendarDays", "Event"], ["Brush", "HD and airbrush"], ["Smile", "Makeover and styling"]];

// Column span per card on desktop; repeats safely if you add more looks.
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

const steps = [
    ["Consult", "Share your occasion, outfit and the look you love."],
    ["Trial", "Try your look before the big day so you walk in certain."],
    ["The big day", "Long-lasting makeup, applied with premium, skin-friendly products."],
];

export default function Makeup() {
    return (
        <>
            <Seo path="/makeup" title="Bridal & Party Makeup Artist in Alappuzha & Kochi | Pearl White"
                description="Bridal, engagement, party and HD/airbrush makeup by professional artists at Pearl White Hair Studio in Alappuzha, Ernakulam and Sharjah." />
            <PageHero crumb="Makeup" lines={["Flawless makeup", "for every occasion."]} image={img.makeup1}
                text="Professional, long-lasting and customised makeup that enhances your natural beauty for any special moment." />

            {/* LOOKBOOK */}
            <section className="py-20 md:py-32">
                <Container>
                    <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <Label>Makeup for every look</Label>
                            <Lines lines={["Find the look", "that feels like you."]} className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl" />
                        </div>
                        <Fade className="max-w-xs text-sm leading-7 text-ink/55"><p>From the bridal moment to a night out, every look is customised to you.</p></Fade>
                    </div>

                    <div className="grid gap-5 md:grid-cols-12">
                        {makeupLooks.map((m, i) => {
                            const shape = i % 3 === 0 ? "rounded-[2.5rem]" : "rounded-t-[10rem] rounded-b-[2.5rem]";
                            return (
                                <article key={m.id} id={m.id} className={`group relative h-[26rem] scroll-mt-28 md:h-[34rem] ${spans[i % spans.length]}`}>
                                    <Img src={m.img} alt={m.title} className={`h-full w-full ${shape}`} imgClassName="transition-transform duration-[1600ms] group-hover:scale-[1.06]" />

                                    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${shape}`}>
                                        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent transition-opacity duration-500" />
                                    </div>

                                    <div className="absolute inset-x-0 bottom-0 p-7 pr-24 text-white sm:p-9 sm:pr-28">
                                        <h3 className="text-3xl sm:text-4xl">{m.title}</h3>
                                        <div className="grid grid-rows-[1fr] transition-all duration-500 md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]">
                                            <div className="overflow-hidden">
                                                <p className="mt-2 max-w-xs text-sm leading-6 text-white/75">{m.text}</p>
                                                <Link to="/contact" className="mt-4 inline-block text-xs font-medium text-champagne-soft underline-offset-4 hover:underline">Enquire about this look</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <span className="absolute bottom-7 right-7 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-champagne group-hover:text-white sm:bottom-9 sm:right-9">
                                        <ArrowUpRight size={18} strokeWidth={1.5} />
                                    </span>
                                </article>
                            );
                        })}
                    </div>
                </Container>
            </section>

            {/* COMPLETE SOLUTIONS */}
            <section className="relative overflow-hidden bg-night py-24 text-white md:py-32">
                <div className="spin-slow pointer-events-none absolute -right-44 -top-44 h-[520px] w-[520px] rounded-full border border-dashed border-white/10" />
                <Container className="relative">
                    <div className="mb-16 text-center">
                        <Label light>What we do</Label>
                        <Lines lines={["Complete makeup solutions"]} className="text-center text-4xl sm:text-5xl" />
                    </div>
                    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-12">
                        {expertise.map(([ic, t], i) => (
                            <Fade as="li" key={t} delay={i * 0.07} className="group w-36 text-center">
                                <span className="relative mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full bg-white/5 text-champagne ring-1 ring-white/10 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:bg-champagne group-hover:text-night">
                                    <span className="spin-slow absolute -inset-2 rounded-full border border-dashed border-champagne/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                    <Icon name={ic} size={32} />
                                </span>
                                <span className="text-sm font-medium text-white/85">{t}</span>
                            </Fade>
                        ))}
                    </ul>
                </Container>
            </section>

            {/* ARTISTS + PROCESS */}
            <section className="py-24 md:py-36">
                <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
                    <div className="relative">
                        <Img src={img.makeup3} alt="Makeup artist applying eyeshadow" parallax className="aspect-[5/4] rounded-[2.5rem]" />

                        <div className="absolute -bottom-8 -right-3 hidden h-40 w-40 sm:block">
                            <span className="spin-slow absolute -inset-2 rounded-full border border-dashed border-champagne/60" />
                            <Img src={img.makeup2} alt="" className="aspect-square w-full rounded-full border-[6px] border-white" />
                        </div>

                        <div className="absolute left-5 top-5 flex items-center gap-3 rounded-full bg-white/90 py-2 pl-2 pr-5 shadow-lg backdrop-blur-sm sm:left-7 sm:top-7">
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-champagne/15 text-champagne"><Brush size={16} strokeWidth={1.5} /></span>
                            <span className="text-xs font-medium text-ink">HD and airbrush finish</span>
                        </div>
                    </div>

                    <div>
                        <Label>The Pearl White touch</Label>
                        <Lines lines={["Professional artists,", "stunning results."]} className="text-4xl leading-[1.1] sm:text-5xl" />
                        <Fade delay={0.2} className="my-6 max-w-md leading-relaxed text-ink/70">
                            <p>Our experienced makeup artists use premium, skin-friendly products and the latest techniques to create a look that is uniquely yours. Book a trial before the big day so you walk in certain.</p>
                        </Fade>

                        <ol className="mb-10 mt-8 space-y-7 border-l border-champagne/40 pl-7">
                            {steps.map(([t, d], i) => (
                                <Fade as="li" key={t} delay={i * 0.12} className="relative">
                                    <span className="absolute -left-[2.07rem] top-2 h-2.5 w-2.5 rounded-full bg-champagne ring-4 ring-white" />
                                    <h3 className="text-xl">{t}</h3>
                                    <p className="mt-1 max-w-sm text-sm leading-6 text-ink/65">{d}</p>
                                </Fade>
                            ))}
                        </ol>

                        <Btn to="/contact">Book a makeup trial</Btn>
                    </div>
                </Container>
            </section>

            <CTA lines={["Book your makeup", "appointment today."]} text="Look and feel your best for your special day." image={img.bride} />
        </>
    );
}