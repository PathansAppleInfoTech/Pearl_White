
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
    Btn,
    Img,
    Lines,
    Fade,
    Container,
    WhatsAppIcon,
    Label
} from "../lib/ui";

import { whatsappUrl } from "../data/siteConfig";
import { img } from "../data/images";

const Buttons = ({ dark = false }) => (
    <div className="flex flex-wrap items-center gap-3">
        <Btn
            to="/contact"
            variant={dark ? "light" : "solid"}
            icon={<CalendarDays size={16} strokeWidth={1.6} />}
        >
            Book Appointment
        </Btn>

        <Btn
            href={whatsappUrl()}
            variant={dark ? "glass" : "outline"}
            icon={<WhatsAppIcon className="h-[17px] w-[17px]" />}
        >
            WhatsApp Enquiry
        </Btn>
    </div>
);

export default function CTA({
    variant = "arch",
    lines,
    text,
    image = img.salon1
}) {

    /* Full-width photographic CTA */
    if (variant === "image") {
        return (
            <section className="relative isolate overflow-hidden bg-[#191b1e] py-24 sm:py-28 md:py-36">

                <Img
                    src={image}
                    alt="Pearl White Hair Studio"
                    parallax
                    reveal={false}
                    className="absolute inset-0 -z-20"
                />

                <div className="absolute inset-0 -z-10 bg-black/35" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

                <Container className="relative">
                    <div className="mx-auto max-w-4xl text-center">

                        <Fade className="mb-6 flex items-center justify-center gap-3">
                            <span className="h-px w-8 bg-champagne" />
                            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/75">
                                Your Pearl White Experience
                            </span>
                            <span className="h-px w-8 bg-champagne" />
                        </Fade>

                        <Lines
                            lines={lines}
                            italicLast
                            className="mx-auto max-w-4xl text-[2.5rem] leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl"
                        />

                        <Fade
                            delay={0.3}
                            className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8"
                        >
                            <p>{text}</p>
                        </Fade>

                        <Fade
                            delay={0.45}
                            className="mt-9 flex justify-center"
                        >
                            <Buttons dark />
                        </Fade>

                        <Fade delay={0.6}>
                            <div className="mx-auto mt-14 flex max-w-xs items-center justify-center gap-4 border-t border-white/20 pt-5">
                                <span className="text-[9px] uppercase tracking-[0.2em] text-white/55">
                                    Hair
                                </span>
                                <span className="h-1 w-1 rounded-full bg-champagne" />
                                <span className="text-[9px] uppercase tracking-[0.2em] text-white/55">
                                    Skin
                                </span>
                                <span className="h-1 w-1 rounded-full bg-champagne" />
                                <span className="text-[9px] uppercase tracking-[0.2em] text-white/55">
                                    Beauty
                                </span> 
                            </div>
                        </Fade>

                    </div>
                </Container>
            </section>
        );
    }

    /* Pearl panel with an editorial arched photograph */
    return (
        <section className="px-4 py-16 sm:px-8 md:py-24">

            <div className="pearl-sheen relative mx-auto grid max-w-7xl items-center overflow-hidden rounded-[2rem] bg-[#f5f3ef] sm:rounded-[2.75rem] md:grid-cols-[1.05fr_.95fr] md:rounded-[3.5rem]">

                {/* Soft background details */}
                <div className="pointer-events-none absolute -left-28 -top-28 h-72 w-72 rounded-full border border-[#bfa27a]/15" />
                <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full border border-[#bfa27a]/10" />

                <div className="relative z-10 px-7 pb-12 pt-12 sm:px-12 sm:pb-14 sm:pt-16 md:px-16 md:py-20 lg:px-20">

                    <Label>A Little Time For You</Label>


                    <Lines
                        lines={lines}
                        italicLast
                        className="max-w-xl text-[2.5rem] leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl md:text-[3.5rem]"
                    />

                    <Fade
                        delay={0.25}
                        className="mb-8 mt-6 max-w-md text-sm leading-7 text-ink/65 sm:text-base sm:leading-8"
                    >
                        <p>{text}</p>
                    </Fade>

                    <Fade delay={0.4}>
                        <Buttons />
                    </Fade>

                    <Fade delay={0.5}>
                        <div className="mt-10 flex items-center gap-3">
                            <span className="h-px w-8 bg-champagne/70" />
                            <span className="text-[9px] uppercase tracking-[0.2em] text-ink/45">
                                Beauty, thoughtfully redefined
                            </span>
                        </div>
                    </Fade>

                </div>

                {/* Editorial image */}
                <div className="relative flex h-full min-h-[320px] items-end justify-center px-7 sm:px-12 md:min-h-[540px] md:px-8 md:pt-12">

                    <div className="absolute inset-0 bg-gradient-to-br from-[#e9e4dc] via-transparent to-[#ded7cd]/50" />

                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="relative z-10 h-full w-full max-w-[390px]"
                    >
                        <Img
                            src={image}
                            alt="Pearl White salon beauty experience"
                            className="arch h-full min-h-[350px] w-full md:min-h-[490px]"
                            parallax
                        />
                    </motion.div>

                    <div className="absolute bottom-8 right-8 z-20 hidden items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ink/50 md:flex">
                        <span className="h-px w-6 bg-champagne" />
                        Pearl White
                        {/* <ArrowUpRight size={13} /> */}
                    </div>

                </div>
            </div>
        </section>
    );
}
