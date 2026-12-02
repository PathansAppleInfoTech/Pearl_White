import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

export default function Count({ to, decimals = 0, suffix = "" }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const [v, setV] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
        return () => c.stop();
    }, [inView, to]);
    return <span ref={ref}>{v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}
