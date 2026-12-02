import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import HairServices from "./pages/HairServices";
import SkinBeauty from "./pages/SkinBeauty";
import HairExtensions from "./pages/HairExtensions";
import Makeup from "./pages/Makeup";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import { WhatsAppIcon } from "./lib/ui";
import { whatsappUrl } from "./data/siteConfig";
import { ArrowUp } from "lucide-react";

function ScrollManager() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        const lenis = window.lenis;
        const go = () => {
            if (hash) {
                const el = document.getElementById(hash.slice(1));
                if (el) return lenis ? lenis.scrollTo(el, { offset: -110, duration: 1.4 }) : el.scrollIntoView({ behavior: "smooth" });
            }
            lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
        };
        const t = setTimeout(go, hash ? 350 : 0);
        return () => clearTimeout(t);
    }, [pathname, hash]);
    return null;
}

export default function App() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        window.lenis = lenis;
        let id;
        const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
        id = requestAnimationFrame(raf);
        return () => { cancelAnimationFrame(id); lenis.destroy(); window.lenis = null; };
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <ScrollManager />
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/hair-services" element={<HairServices />} />
                    <Route path="/skin-beauty" element={<SkinBeauty />} />
                    <Route path="/hair-extensions" element={<HairExtensions />} />
                    <Route path="/makeup" element={<Makeup />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Home />} />
                </Routes>
            </main>
            <Footer />
            {/* Back to Top */}
            <button
                type="button"
                onClick={() => {
                    if (window.lenis) {
                        window.lenis.scrollTo(0, { duration: 1.2 });
                    } else {
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        });
                    }
                }}
                aria-label="Back to top"
                title="Back to top"
                className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full border border-[#D5D9DE] bg-white text-[#25282C] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#25282C] hover:text-white"
            >
                <ArrowUp className="h-6 w-6" />
            </button>

            {/* WhatsApp */}
            <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
            >
                <WhatsAppIcon className="h-7 w-7" />
            </a>
        </MotionConfig>
    );
}
