import { Seo, Img, Icon, Lines, Fade, Label, Container, Btn } from "../lib/ui";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { makeupLooks } from "../data/services";
import { img } from "../data/images";

const expertise = [["Gem", "Bridal"], ["Heart", "Engagement"], ["Wine", "Party"], ["CalendarDays", "Event"], ["Brush", "HD and airbrush"], ["Smile", "Makeover and styling"]];
const layout = ["md:col-span-7 aspect-[4/3] md:aspect-[16/11]", "md:col-span-5 aspect-[4/5]", "md:col-span-5 aspect-[4/5]", "md:col-span-7 aspect-[4/3] md:aspect-[16/11]"];

export default function Makeup() {
    return (
        <>
            <Seo path="/makeup" title="Bridal & Party Makeup Artist in Alappuzha & Kochi | Pearl White"
                description="Bridal, engagement, party and HD/airbrush makeup by professional artists at Pearl White Hair Studio in Alappuzha, Ernakulam and Sharjah." />
            <PageHero crumb="Makeup" lines={["Flawless makeup", "for every occasion."]} image={img.makeup1}
                text="Professional, long-lasting and customised makeup that enhances your natural beauty for any special moment." />

            <section className="py-20 md:py-32">
                <Container>
                    <div className="mb-14 max-w-2xl"><Label>Makeup for every look</Label>
                        <Lines lines={["Find the look", "that feels like you."]} className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl" /></div>
                    <div className="grid gap-5 md:grid-cols-12">
                        {makeupLooks.map((m, i) => (
                            <article key={m.id} id={m.id} className={`group relative scroll-mt-28 ${layout[i].split(" ")[0]} ${layout[i].split(" ")[1] || ""}`}>
                                <Img src={m.img} alt={m.title} className={`h-full min-h-[22rem] w-full ${i % 3 === 0 ? "rounded-[2.5rem]" : "rounded-t-[10rem] rounded-b-[2.5rem]"}`} imgClassName="transition-transform duration-[1400ms] group-hover:scale-105" />
                                <div className="absolute inset-x-0 bottom-0 rounded-b-[2.5rem] bg-gradient-to-t from-night/85 to-transparent p-7 text-white">
                                    <h3 className="text-3xl">{m.title}</h3><p className="mt-1 max-w-xs text-sm text-white/75">{m.text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="bg-pearl py-24 md:py-32">
                <Container>
                    <Lines lines={["Complete makeup solutions"]} className="mb-14 text-center text-4xl sm:text-5xl" />
                    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                        {expertise.map(([ic, t], i) => (
                            <Fade as="li" key={t} delay={i * 0.07} className="w-36 text-center">
                                <span className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-full bg-white text-champagne shadow-[0_20px_40px_-20px_rgba(37,40,44,.3)]"><Icon name={ic} size={32} /></span>
                                <span className="text-sm font-medium">{t}</span>
                            </Fade>
                        ))}
                    </ul>
                </Container>
            </section>

            <section className="py-24 md:py-36">
                <Container className="grid items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <Img src={img.makeup3} alt="Makeup artist applying eyeshadow" parallax className="aspect-[5/4] rounded-[2.5rem]" />
                        <Img src={img.makeup2} alt="" className="absolute -bottom-8 -right-3 hidden aspect-square w-40 rounded-full border-[6px] border-white sm:block" />
                    </div>
                    <div>
                        <Label>The Pearl White touch</Label>
                        <Lines lines={["Professional artists,", "stunning results."]} className="text-4xl leading-[1.1] sm:text-5xl" />
                        <Fade delay={0.2} className="my-6 max-w-md leading-relaxed text-ink/70"><p>Our experienced makeup artists use premium, skin-friendly products and the latest techniques to create a look that is uniquely yours. Book a trial before the big day so you walk in certain.</p></Fade>
                        <Btn to="/contact">Book a makeup trial</Btn>
                    </div>
                </Container>
            </section>
            <CTA lines={["Book your makeup", "appointment today."]} text="Look and feel your best for your special day." image={img.bride} />
        </>
    );
}
