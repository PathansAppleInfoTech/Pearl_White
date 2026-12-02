
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    Menu,
    X,
    ChevronDown,
    ArrowUpRight,
    CalendarDays,
} from "lucide-react";

import { siteConfig, navigation } from "../data/siteConfig";

const ease = [0.22, 1, 0.36, 1];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState(null);

    const location = useLocation();

    // Scroll detection
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close menu on route change
    useEffect(() => {
        setOpen(false);
        setActiveSubmenu(null);
    }, [location.pathname, location.hash]);

    // Prevent background scrolling on mobile menu
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const closeMenu = () => {
        setOpen(false);
        setActiveSubmenu(null);
    };

    const isActive = (path) => {
        const basePath = path.split("#")[0];

        if (basePath === "/") {
            return location.pathname === "/";
        }

        return location.pathname.startsWith(basePath);
    };

    return (
        <>
            {/* HEADER */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    width: scrolled
                        ? "min(94%, 1120px)"
                        : "min(96%, 1400px)",
                }}
                transition={{
                    duration: 0.5,
                    ease,
                }}
                className={`
                    fixed left-1/2 top-3 z-[100]
                    -translate-x-1/2
                    rounded-full border
                    backdrop-blur-2xl
                    transition-colors duration-500
                    sm:top-5

                    ${scrolled
                        ? "border-black/[0.07] bg-white/90 shadow-[0_12px_40px_-15px_rgba(0,0,0,.18)]"
                        : "border-white/20 bg-black/10 shadow-[0_8px_30px_-15px_rgba(0,0,0,.12)]"
                    }
                `}
            >
                <div className="
                    flex items-center justify-between
                    gap-3 px-4 py-2
                    sm:px-5 sm:py-2.5
                    lg:px-7
                ">

                    {/* LOGO */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        aria-label="Pearl White Hair Studio Home"
                        className="relative z-10 shrink-0"
                    >
                        <img
                            src={siteConfig.logo}
                            alt={siteConfig.name}
                            className={`
        h-7 w-auto max-w-[105px]
        object-contain
        sm:h-8 sm:max-w-[125px]
        transition-all duration-300
        ${scrolled ? "brightness-0" : "brightness-100"}
    `}
                        />
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav
                        className="hidden items-center gap-0.5 xl:flex"
                        aria-label="Main navigation"
                    >
                        {navigation.map((item) => (
                            <div
                                key={item.path}
                                className="group relative"
                            >
                                <Link
                                    to={item.path}
                                    aria-current={
                                        isActive(item.path)
                                            ? "page"
                                            : undefined
                                    }
                                    className={`
                                        relative flex items-center gap-1
                                        whitespace-nowrap rounded-full
                                        px-3 py-2.5
                                        text-[12px] font-medium
                                        transition-all duration-300

                                        ${scrolled
                                            ? "text-ink/80 hover:bg-black/5 hover:text-ink"
                                            : "text-white/95 hover:bg-white/15 hover:text-white"
                                        }
                                    `}
                                >
                                    {item.label}

                                    {item.children && (
                                        <ChevronDown
                                            size={13}
                                            strokeWidth={1.8}
                                            className="
                                                transition-transform
                                                duration-300
                                                group-hover:rotate-180
                                            "
                                        />
                                    )}

                                    {/* ACTIVE UNDERLINE */}
                                    <span
                                        className={`
                                            absolute bottom-1.5
                                            left-3 right-3 h-px
                                            origin-left
                                            transition-transform duration-300

                                            ${scrolled
                                                ? "bg-ink"
                                                : "bg-white"
                                            }

                                            ${isActive(item.path)
                                                ? "scale-x-100"
                                                : "scale-x-0 group-hover:scale-x-100"
                                            }
                                        `}
                                    />
                                </Link>

                                {/* DESKTOP DROPDOWN */}
                                {item.children && (
                                    <div className="
                                        invisible pointer-events-none
                                        absolute left-0 top-full z-50
                                        w-[255px] translate-y-3 pt-4
                                        opacity-0
                                        transition-all duration-300

                                        group-hover:visible
                                        group-hover:pointer-events-auto
                                        group-hover:translate-y-0
                                        group-hover:opacity-100

                                        group-focus-within:visible
                                        group-focus-within:pointer-events-auto
                                        group-focus-within:translate-y-0
                                        group-focus-within:opacity-100
                                    ">
                                        <div className="
                                            rounded-2xl
                                            border border-black/[0.06]
                                            bg-white/95 p-3
                                            shadow-[0_20px_60px_-20px_rgba(0,0,0,.2)]
                                            backdrop-blur-2xl
                                        ">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.path}
                                                    to={child.path}
                                                    className="
                                                        group/item flex
                                                        items-center
                                                        justify-between
                                                        gap-3 rounded-xl
                                                        px-4 py-3
                                                        text-[12px]
                                                        font-medium
                                                        text-ink/65
                                                        transition-all
                                                        hover:bg-pearl
                                                        hover:text-ink
                                                    "
                                                >
                                                    {child.label}

                                                    <ArrowUpRight
                                                        size={14}
                                                        className="
                                                            opacity-0
                                                            transition-all
                                                            group-hover/item:translate-x-0.5
                                                            group-hover/item:opacity-100
                                                        "
                                                    />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* DESKTOP CTA */}
                    <div className="hidden shrink-0 xl:block">
                        <Link
                            to="/contact"
                            className={`
                                group flex items-center gap-2
                                rounded-full border
                                px-5 py-3
                                text-[11px] font-semibold
                                transition-all duration-300

                                ${scrolled
                                    ? "border-ink bg-ink text-white hover:bg-night"
                                    : "border-white/50 bg-white/15 text-white backdrop-blur-xl hover:bg-white hover:text-ink"
                                }
                            `}
                        >
                            <CalendarDays size={14} />

                            Book Appointment

                            <ArrowUpRight
                                size={14}
                                className="
                                    transition-transform duration-300
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                "
                            />
                        </Link>
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        type="button"
                        onClick={() => {
                            setOpen((prev) => !prev);
                            setActiveSubmenu(null);
                        }}
                        aria-label={
                            open
                                ? "Close navigation"
                                : "Open navigation"
                        }
                        aria-expanded={open}
                        aria-controls="mobile-navigation"
                        className={`
                            relative z-10 grid h-9 w-9
                            shrink-0 place-items-center
                            rounded-full border
                            backdrop-blur-md
                            transition-all duration-300

                            ${scrolled
                                ? "border-black/10 bg-black/[0.04] text-ink hover:bg-black/10"
                                : "border-white/30 bg-white/10 text-white hover:bg-white/20"
                            }

                            xl:hidden
                        `}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {open ? (
                                <motion.span
                                    key="close"
                                    initial={{
                                        opacity: 0,
                                        rotate: -90,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotate: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotate: 90,
                                    }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X size={19} />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="menu"
                                    initial={{
                                        opacity: 0,
                                        rotate: 90,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotate: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotate: -90,
                                    }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Menu size={20} />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </motion.header>

            {/* MOBILE BACKDROP */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={closeMenu}
                        className="
                            fixed inset-0 z-[90]
                            bg-black/30 backdrop-blur-[3px]
                            xl:hidden
                        "
                    />
                )}
            </AnimatePresence>

            {/* MOBILE NAVIGATION */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-navigation"
                        initial={{
                            opacity: 0,
                            y: -12,
                            scale: 0.97,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: -10,
                            scale: 0.98,
                        }}
                        transition={{
                            duration: 0.3,
                            ease,
                        }}
                        className="
                            fixed left-3 right-3 top-[76px]
                            z-[95] max-h-[calc(100svh-95px)]
                            overflow-y-auto
                            rounded-[24px]
                            border border-white/70
                            bg-white/95 p-4
                            shadow-[0_25px_70px_-20px_rgba(0,0,0,.25)]
                            backdrop-blur-2xl
                            xl:hidden
                        "
                    >
                        {/* MOBILE MENU HEADER */}
                        <div className="
                            mb-3 flex items-center
                            justify-between border-b
                            border-black/[0.06] pb-3
                        ">
                            <span className="
                                text-[10px] font-semibold
                                uppercase tracking-[0.25em]
                                text-ink/40
                            ">
                                Explore Pearl White
                            </span>

                            <span className="
                                text-[10px] tracking-wide
                                text-ink/40
                            ">
                                Hair · Skin · Beauty
                            </span>
                        </div>

                        {/* MOBILE LINKS */}
                        <nav className="flex flex-col">
                            {navigation.map((item, index) => {
                                const hasChildren = Boolean(
                                    item.children?.length
                                );

                                const expanded =
                                    activeSubmenu === item.path;

                                return (
                                    <div
                                        key={item.path}
                                        className="
                                            border-b
                                            border-black/[0.06]
                                            last:border-0
                                        "
                                    >
                                        <div className="
                                            flex items-center
                                            justify-between
                                        ">
                                            <Link
                                                to={item.path}
                                                onClick={closeMenu}
                                                className={`
                                                    flex-1 py-3.5
                                                    text-[13px]
                                                    font-medium
                                                    transition-colors

                                                    ${isActive(item.path)
                                                        ? "text-ink"
                                                        : "text-ink/65 hover:text-ink"
                                                    }
                                                `}
                                            >
                                                <span className="
                                                    mr-3 text-[10px]
                                                    text-ink/30
                                                ">
                                                    0{index + 1}
                                                </span>

                                                {item.label}
                                            </Link>

                                            {hasChildren && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveSubmenu(
                                                            expanded
                                                                ? null
                                                                : item.path
                                                        )
                                                    }
                                                    aria-label={
                                                        `Toggle ${item.label} submenu`
                                                    }
                                                    aria-expanded={expanded}
                                                    className="
                                                        grid h-9 w-9
                                                        place-items-center
                                                        rounded-full
                                                        text-ink/60
                                                        hover:bg-pearl
                                                    "
                                                >
                                                    <ChevronDown
                                                        size={16}
                                                        className={`
                                                            transition-transform
                                                            duration-300
                                                            ${expanded
                                                                ? "rotate-180"
                                                                : ""
                                                            }
                                                        `}
                                                    />
                                                </button>
                                            )}
                                        </div>

                                        {/* MOBILE SUBMENU */}
                                        <AnimatePresence>
                                            {hasChildren && expanded && (
                                                <motion.div
                                                    initial={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        height: "auto",
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    transition={{
                                                        duration: 0.25,
                                                    }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="
                                                        mb-3 ml-8
                                                        border-l
                                                        border-black/10
                                                        pl-4
                                                    ">
                                                        {item.children.map(
                                                            (child) => (
                                                                <Link
                                                                    key={child.path}
                                                                    to={child.path}
                                                                    onClick={closeMenu}
                                                                    className="
                                                                        block py-2.5
                                                                        text-[12px]
                                                                        text-ink/55
                                                                        transition-colors
                                                                        hover:text-ink
                                                                    "
                                                                >
                                                                    {child.label}
                                                                </Link>
                                                            )
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </nav>

                        {/* MOBILE CTA */}
                        <Link
                            to="/contact"
                            onClick={closeMenu}
                            className="
                                group mt-5 flex w-full
                                items-center justify-between
                                rounded-full bg-ink
                                px-5 py-4
                                text-[12px] font-semibold
                                text-white
                                transition-all duration-300
                                hover:bg-night
                            "
                        >
                            <span className="
                                flex items-center gap-2.5
                            ">
                                <CalendarDays size={16} />
                                Book an Appointment
                            </span>

                            <ArrowUpRight
                                size={17}
                                className="
                                    transition-transform
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                "
                            />
                        </Link>

                        {/* MOBILE CONTACT */}
                        <div className="
                            mt-5 flex flex-wrap
                            items-center justify-between
                            gap-3 px-1
                        ">
                            <a
                                href={`tel:${siteConfig.phoneLink}`}
                                className="
                                    text-[11px] font-medium
                                    text-ink/55
                                    hover:text-ink
                                "
                            >
                                {siteConfig.phone}
                            </a>

                            <a
                                href={`mailto:${siteConfig.email}`}
                                className="
                                    text-[11px]
                                    text-ink/55
                                    hover:text-ink
                                "
                            >
                                Email Us
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
