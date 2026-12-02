
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lines, Fade, Container } from "../lib/ui";

export default function PageHero({ lines, text, image, crumb }) {
    return (
        <section className="relative isolate flex min-h-[360px] items-end overflow-hidden rounded-b-[2.25rem] bg-night md:h-[38vh] md:rounded-b-[4rem]">

            <motion.img
                src="/assets/images/pageHero.png"
                alt="Pearl White Hair Studio"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
            />

            <div className="absolute inset-0 -z-10 bg-black/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-black/10 to-black/15" />

            <Container className="pb-10 pt-32 md:pb-12">

                <Fade y={8} className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                    <Link to="/" className="transition-colors hover:text-white">
                        Home
                    </Link>
                    <span className="h-px w-6 bg-champagne" />
                    <span className="transition-colors hover:text-white">{crumb}</span>
                </Fade>

                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <Lines
                        as="h1"
                        lines={lines}
                        italicLast
                        className="max-w-3xl text-[1.5rem] leading-[1.08] tracking-tight text-white sm:text-[1.75rem] md:text-[2.25rem]"
                    />

                    <Fade
                        delay={0.3}
                        className="max-w-sm text-[12px] leading-relaxed text-white/80 md:pb-2"
                    >
                        <p>{text}</p>
                    </Fade>

                </div>
            </Container>
        </section>
    );
}
