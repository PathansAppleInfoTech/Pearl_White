
import { Link } from "react-router-dom";

import {
    Facebook,
    Instagram,
    Youtube,
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

import {
    navigation,
    footerServices,
    branches,
    siteConfig,
} from "../data/siteConfig";

import { Container } from "../lib/ui";

export default function Footer() {
    const socialLinks = [
        { icon: Instagram, label: "Instagram", href: siteConfig.instagram },
        { icon: Facebook, label: "Facebook", href: siteConfig.facebook },
        { icon: Youtube, label: "YouTube", href: siteConfig.youtube },
    ];

    return (
        <footer className="relative overflow-hidden bg-night text-white/65">

            <Container>

                {/* MAIN FOOTER */}
                <div className="grid gap-12 border-b border-white/10 py-16 sm:py-20 lg:grid-cols-[1.3fr_.8fr_1fr_1.2fr] lg:gap-12 lg:py-24">

                    {/* BRAND INFORMATION */}
                    <div>

                        <Link
                            to="/"
                            aria-label={siteConfig.name}
                            className="inline-flex"
                        >
                            <img
                                src={siteConfig.logo}
                                alt={siteConfig.name}
                                width="140"
                                height="42"
                                className="h-9 w-auto max-w-[140px] object-contain sm:h-10"
                                loading="lazy"
                            />
                        </Link>

                        <p className="mt-6 max-w-xs text-[13px] leading-7 text-white/50">
                            A destination for professional hair, skin,
                            beauty and premium hair extension solutions.
                            Discover the Pearl White experience.
                        </p>

                        {/* SOCIAL LINKS */}
                        <div className="mt-7 flex items-center gap-3">

                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-night"
                                >
                                    <Icon size={16} strokeWidth={1.6} />
                                </a>
                            ))}

                        </div>

                    </div>


                    {/* QUICK LINKS */}
                    <div>

                        <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.23em] text-white">
                            Explore
                        </h3>

                        <ul className="space-y-4">

                            {navigation.map((item) => (
                                <li key={item.path}>

                                    <Link
                                        to={item.path}
                                        className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-white"
                                    >
                                        {item.label}

                                        <ArrowUpRight
                                            size={12}
                                            className="opacity-0 transition-opacity group-hover:opacity-100"
                                        />
                                    </Link>

                                </li>
                            ))}

                        </ul>

                    </div>


                    {/* SERVICES */}
                    <div>

                        <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.23em] text-white">
                            Our Services
                        </h3>

                        <ul className="space-y-4">

                            {footerServices.map((service) => (
                                <li key={service.label}>

                                    <Link
                                        to={service.path}
                                        className="group inline-flex items-center gap-2 text-[13px] text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-white"
                                    >
                                        {service.label}

                                        <ArrowUpRight
                                            size={12}
                                            className="opacity-0 transition-opacity group-hover:opacity-100"
                                        />
                                    </Link>

                                </li>
                            ))}

                        </ul>

                    </div>


                    {/* CONTACT & LOCATIONS */}
                    <div>

                        <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.23em] text-white">
                            Find Us
                        </h3>

                        <div className="space-y-7">

                            {branches.map((branch) => (
                                <div
                                    key={branch.id}
                                    className="flex items-start gap-3"
                                >

                                    <MapPin
                                        size={16}
                                        strokeWidth={1.5}
                                        className="mt-1 shrink-0 text-white/45"
                                    />

                                    <div>
                                        <h4 className="font-display text-lg font-normal text-white">
                                            {branch.city}
                                        </h4>

                                        <p className="mt-1 max-w-[220px] text-[12px] leading-6 text-white/45">
                                            {branch.address}
                                        </p>
                                    </div>

                                </div>
                            ))}

                            <div className="border-t border-white/10 pt-6">

                                <a
                                    href={`mailto:${siteConfig.email}`}
                                    className="mb-5 flex items-center gap-3 text-[13px] text-white/55 transition-colors hover:text-white"
                                >
                                    <Mail size={16} strokeWidth={1.5} />
                                    {siteConfig.email}
                                </a>

                                <a
                                    href={`tel:${siteConfig.phoneLink}`}
                                    className="flex items-center gap-3 text-[13px] text-white/55 transition-colors hover:text-white"
                                >
                                    <Phone size={16} strokeWidth={1.5} />
                                    {siteConfig.phone}
                                </a>

                            </div>

                        </div>

                    </div>

                </div>


                {/* BOTTOM BAR */}
                <div className="flex flex-col justify-between gap-4 py-6 text-[11px] sm:flex-row sm:items-center">

                    <p className="text-white/40">
                        © {new Date().getFullYear()} {siteConfig.name}.
                        All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">

                        <Link
                            to="/contact"
                            className="text-white/40 transition-colors hover:text-white"
                        >
                            Contact Us
                        </Link>

                        <span className="h-1 w-1 rounded-full bg-white/25" />

                        <span className="text-white/40">
                            Alappuzha · Ernakulam · Sharjah
                        </span>

                    </div>

                </div>

            </Container>


            {/* BRAND WATERMARK */}
            {/* <div
                aria-hidden="true"
                className="pointer-events-none select-none overflow-hidden"
            >
                <p className="whitespace-nowrap text-center font-display text-[17vw] font-medium leading-[0.8] tracking-[-0.06em] text-white/[0.045]">
                    PEARL WHITE
                </p>
            </div> */}

        </footer>
    );
}
