import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CalendarDays, Check, Send, ArrowUpRight } from "lucide-react";
import { Seo, Container, Lines, Fade, Label, WhatsAppIcon } from "../lib/ui";
import PageHero from "../components/PageHero";
import { img } from "../data/images";
import { branches, siteConfig, whatsappUrl } from "../data/siteConfig";

const services = ["Hair Straightening", "Hair Smoothening", "Hair Botox", "Hair Coloring", "Haircut & Styling", "Hair Spa", "Facial & HydraFacial", "Threading", "Waxing", "Manicure & Pedicure", "Hair Extensions", "Bridal Makeup", "Party / Event Makeup"];

const how = [
    [CalendarDays, "Choose", "Pick your service, date and time."],
    [Send, "Send", "Your details open in WhatsApp, ready to send."],
    [Check, "Confirmed", "Our team confirms your booking on WhatsApp."],
];

const ease = [0.22, 1, 0.36, 1];
const field = "w-full border-b border-ink/25 bg-transparent py-3 text-base outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

// Local-time yyyy-mm-dd (toISOString alone can be a day off around midnight)
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];
const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };

const Field = ({ label, className = "", children }) => (
    <label className={`group block ${className}`}>
        <span className="text-sm text-ink/70 transition-colors group-focus-within:text-champagne">{label}</span>
        {children}
    </label>
);

function Sent({ phone, onReset }) {
    return (
        <div className="py-6 text-center sm:py-10">
            <motion.svg viewBox="0 0 52 52" className="mx-auto h-20 w-20 text-champagne" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <motion.circle cx="26" cy="26" r="24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease }} />
                <motion.path d="M15 27l8 8 14-16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6, ease }} />
            </motion.svg>
            <p className="mt-6 font-display text-3xl">Your request is ready in WhatsApp.</p>
            <p className="mx-auto mt-3 max-w-sm text-ink/70">Send the message to confirm. If WhatsApp didn't open, call {phone}.</p>
            <button type="button" onClick={onReset} className="mt-6 text-sm underline underline-offset-4">Book another service</button>
        </div>
    );
}

export default function Contact() {
    const [b, setB] = useState(0);
    const [sent, setSent] = useState(false);
    const [err, setErr] = useState("");
    const [f, setF] = useState({ name: "", phone: "", time: "" });
    const [service, setService] = useState("");
    const [date, setDate] = useState("");
    const branch = branches[b];

    const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
    const filled = [f.name.trim(), f.phone.trim(), service, date, f.time].filter(Boolean).length;

    const reset = () => { setSent(false); setService(""); setDate(""); setF({ name: "", phone: "", time: "" }); };

    const submit = (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.currentTarget));
        if (!service) return setErr("Please choose a service.");
        if (!/^\d{10}$/.test(d.phone.replace(/\s/g, ""))) return setErr("Enter a 10-digit mobile number.");
        setErr("");
        const msg = `Hello Pearl White! I'd like to book an appointment.\nName: ${d.name}\nPhone: +91 ${d.phone}\n${d.email ? `Email: ${d.email}\n` : ""}Studio: ${d.branch}\nService: ${d.service}\nDate: ${d.date}\nTime: ${d.time}${d.notes ? `\nNotes: ${d.notes}` : ""}`;
        window.open(whatsappUrl(msg), "_blank", "noopener");
        setSent(true);
    };

    return (
        <>
            <Seo path="/contact" title="Book an Appointment | Pearl White Hair Studio Alappuzha, Ernakulam & Sharjah"
                description="Book your hair, skin, makeup or extension appointment at Pearl White Hair Studio. Call +91 77364 24435 or message us on WhatsApp." />
            <PageHero crumb="Book appointment" lines={["Reserve your", "beauty session."]} image={img.salon3}
                text="Choose a service, a date and a time. Our team confirms your booking on WhatsApp." />

            {/* HOW IT WORKS */}
            <section className="border-b border-ink/10 bg-white py-10 md:py-12">
                <Container>
                    <ol className="grid gap-6 md:grid-cols-3 md:divide-x md:divide-ink/10">
                        {how.map(([I, t, d], i) => (
                            <Fade as="li" key={t} delay={i * 0.1} className="flex items-center gap-4 md:px-8 md:first:pl-0 md:last:pr-0">
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-champagne/10 text-champagne"><I size={19} strokeWidth={1.4} /></span>
                                <div><p className="font-display text-xl text-ink">{t}</p><p className="text-sm text-ink/60">{d}</p></div>
                            </Fade>
                        ))}
                    </ol>
                </Container>
            </section>

            <section className="bg-pearl py-16 md:py-24">
                <Container className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">

                    {/* FORM */}
                    <div className="rounded-[2.5rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(37,40,44,.25)] sm:p-12">
                        <Label>Book an appointment</Label>
                        <Lines lines={["Tell us what you'd like,", "we'll take care of the rest."]} className="mb-8 text-3xl leading-tight sm:text-4xl" />

                        {sent ? <Sent phone={siteConfig.phone} onReset={reset} /> : (
                            <>
                                <div className="mb-10">
                                    <div className="flex items-center justify-between text-xs text-ink/55">
                                        <span>{filled === 5 ? "All set. Ready to book." : `${filled} of 5 details added`}</span>
                                        <span className="tabular-nums">{Math.round((filled / 5) * 100)}%</span>
                                    </div>
                                    <div className="mt-2 h-px w-full bg-ink/10">
                                        <motion.div className="h-0.5 -translate-y-px bg-champagne" initial={false} animate={{ width: `${(filled / 5) * 100}%` }} transition={{ duration: 0.6, ease }} />
                                    </div>
                                </div>

                                <form onSubmit={submit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                                    <Field label="Full name *"><input name="name" required autoComplete="name" placeholder="Your name" value={f.name} onChange={set("name")} className={field} /></Field>

                                    <Field label="Phone number *">
                                        <span className="flex items-center gap-3 border-b border-ink/25 transition-colors focus-within:border-ink"><span className="text-ink/70">+91</span>
                                            <input name="phone" required inputMode="numeric" autoComplete="tel-national" placeholder="Mobile number" value={f.phone} onChange={set("phone")} className="w-full bg-transparent py-3 outline-none placeholder:text-ink/40" /></span>
                                    </Field>

                                    <Field label="Email (optional)"><input name="email" type="email" autoComplete="email" placeholder="you@email.com" className={field} /></Field>

                                    <Field label="Studio *">
                                        <select name="branch" required value={branch.city} onChange={(e) => setB(Math.max(0, branches.findIndex((x) => x.city === e.target.value)))} className={field}>
                                            {branches.map((x) => <option key={x.id}>{x.city}</option>)}
                                        </select>
                                    </Field>

                                    <div className="sm:col-span-2">
                                        <p className="text-sm text-ink/70">Service *</p>
                                        <input type="hidden" name="service" value={service} />
                                        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Service">
                                            {services.map((s) => {
                                                const on = service === s;
                                                return (
                                                    <button key={s} type="button" role="radio" aria-checked={on} onClick={() => setService(s)}
                                                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-all duration-300 ${on ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink hover:text-ink"}`}>
                                                        {on && <Check size={13} strokeWidth={2.2} />}{s}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <Field label="Preferred date *">
                                        <input name="date" type="date" required min={day(0)} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
                                        <span className="mt-3 flex gap-2">
                                            {[["Today", day(0)], ["Tomorrow", day(1)]].map(([t, v]) => (
                                                <button key={t} type="button" onClick={() => setDate(v)}
                                                    className={`rounded-full border px-3 py-1 text-xs transition ${date === v ? "border-champagne bg-champagne/15 text-ink" : "border-ink/15 text-ink/60 hover:border-ink"}`}>{t}</button>
                                            ))}
                                        </span>
                                    </Field>

                                    <Field label="Preferred time *"><input name="time" type="time" required value={f.time} onChange={set("time")} className={field} /></Field>

                                    <Field label="Additional notes (optional)" className="sm:col-span-2"><textarea name="notes" rows={3} placeholder="Any special request or information" className={field} /></Field>

                                    {err && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{err}</p>}

                                    <button className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 font-medium text-white transition-all duration-500 hover:bg-night hover:shadow-xl sm:col-span-2">
                                        <CalendarDays size={18} strokeWidth={1.6} /> Book Appointment
                                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </button>
                                </form>
                            </>
                        )}
                    </div>

                    {/* STUDIOS */}
                    <aside className="space-y-6">
                        <div className="overflow-hidden rounded-[2.5rem] bg-night text-white">
                            <div className="flex border-b border-white/10" role="tablist">
                                {branches.map((x, i) => (
                                    <button key={x.id} role="tab" aria-selected={b === i} onClick={() => setB(i)}
                                        className={`relative isolate flex-1 px-3 py-4 text-sm transition-colors ${b === i ? "text-night" : "text-white/70 hover:text-white"}`}>
                                        {b === i && <motion.span layoutId="studio-tab" transition={{ type: "spring", stiffness: 380, damping: 34 }} className="absolute inset-0 -z-10 bg-champagne" />}
                                        {x.city}
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div key={branch.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="space-y-5 p-7 text-sm">
                                    <p className="font-display text-2xl">{branch.tag}</p>
                                    <p className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-champagne" />{branch.address}</p>
                                    <div className="flex gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-champagne" /><div>{branch.hours.map((h) => <p key={h}>{h}</p>)}</div></div>
                                    <p className="flex gap-3"><Phone size={18} className="shrink-0 text-champagne" /><a href={`tel:${siteConfig.phoneLink}`} className="transition hover:text-champagne">{siteConfig.phone}</a></p>
                                    <p className="flex gap-3"><Mail size={18} className="shrink-0 text-champagne" /><a href={`mailto:${siteConfig.email}`} className="transition hover:text-champagne">{siteConfig.email}</a></p>
                                    <a href={`https://www.google.com/maps?q=${encodeURIComponent(branch.map)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-champagne-soft transition-all hover:gap-3">
                                        Open in Google Maps <ArrowUpRight size={14} />
                                    </a>
                                </motion.div>
                            </AnimatePresence>

                            <iframe title={`Map of ${branch.city} studio`} loading="lazy" className="h-56 w-full grayscale transition duration-500 hover:grayscale-0" referrerPolicy="no-referrer-when-downgrade"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(branch.map)}&output=embed`} />
                        </div>

                        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-[2rem] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-500 group-hover:scale-110"><WhatsAppIcon className="h-7 w-7" /></span>
                            <span><span className="block font-display text-xl">Need quick assistance?</span><span className="text-sm text-ink/65">Chat with us on WhatsApp for instant booking and queries.</span></span>
                        </a>
                    </aside>
                </Container>
            </section>
        </>
    );
}