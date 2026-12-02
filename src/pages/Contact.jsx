import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CalendarDays } from "lucide-react";
import { Seo, Container, Lines, Fade, Label, WhatsAppIcon } from "../lib/ui";
import PageHero from "../components/PageHero";
import { img } from "../data/images";
import { branches, siteConfig, whatsappUrl } from "../data/siteConfig";

const services = ["Hair Straightening", "Hair Smoothening", "Hair Botox", "Hair Coloring", "Haircut & Styling", "Hair Spa", "Facial & HydraFacial", "Threading", "Waxing", "Manicure & Pedicure", "Hair Extensions", "Bridal Makeup", "Party / Event Makeup"];
const field = "w-full border-b border-ink/25 bg-transparent py-3 text-base outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

export default function Contact() {
    const [b, setB] = useState(0);
    const [sent, setSent] = useState(false);
    const [err, setErr] = useState("");
    const branch = branches[b];

    const submit = (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.currentTarget));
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

            <section className="py-20 md:py-28">
                <Container className="grid gap-16 lg:grid-cols-[1.1fr_.9fr]">
                    <div>
                        <Label>Book an appointment</Label>
                        <Lines lines={["Tell us what you'd like,", "we'll take care of the rest."]} className="mb-10 text-3xl leading-tight sm:text-4xl" />
                        {sent ? (
                            <Fade className="rounded-[2rem] bg-pearl p-8">
                                <p className="font-display text-2xl">Your request is ready in WhatsApp.</p>
                                <p className="mt-2 text-ink/70">Send the message to confirm. If WhatsApp didn't open, call {siteConfig.phone}.</p>
                                <button onClick={() => setSent(false)} className="mt-5 text-sm underline underline-offset-4">Book another service</button>
                            </Fade>
                        ) : (
                            <form onSubmit={submit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                                <label className="block"><span className="text-sm text-ink/70">Full name *</span><input name="name" required autoComplete="name" placeholder="Your name" className={field} /></label>
                                <label className="block"><span className="text-sm text-ink/70">Phone number *</span>
                                    <span className="flex items-center gap-3 border-b border-ink/25 focus-within:border-ink"><span className="text-ink/70">+91</span>
                                        <input name="phone" required inputMode="numeric" autoComplete="tel-national" placeholder="Mobile number" className="w-full bg-transparent py-3 outline-none placeholder:text-ink/40" /></span></label>
                                <label className="block"><span className="text-sm text-ink/70">Email (optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@email.com" className={field} /></label>
                                <label className="block"><span className="text-sm text-ink/70">Studio *</span>
                                    <select name="branch" required defaultValue={branch.city} className={field}>{branches.map((x) => <option key={x.id}>{x.city}</option>)}</select></label>
                                <label className="block sm:col-span-2"><span className="text-sm text-ink/70">Service *</span>
                                    <select name="service" required defaultValue="" className={field}><option value="" disabled>Choose a service</option>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
                                <label className="block"><span className="text-sm text-ink/70">Preferred date *</span><input name="date" type="date" required min={new Date().toISOString().split("T")[0]} className={field} /></label>
                                <label className="block"><span className="text-sm text-ink/70">Preferred time *</span><input name="time" type="time" required className={field} /></label>
                                <label className="block sm:col-span-2"><span className="text-sm text-ink/70">Additional notes (optional)</span><textarea name="notes" rows={3} placeholder="Any special request or information" className={field} /></label>
                                {err && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{err}</p>}
                                <button className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 font-medium text-white transition-colors hover:bg-night sm:col-span-2">
                                    <CalendarDays size={18} strokeWidth={1.6} /> Book Appointment</button>
                            </form>
                        )}
                    </div>

                    <aside className="space-y-8">
                        <div className="overflow-hidden rounded-[2.5rem] bg-night text-white">
                            <div className="flex border-b border-white/10" role="tablist">
                                {branches.map((x, i) => (
                                    <button key={x.id} role="tab" aria-selected={b === i} onClick={() => setB(i)}
                                        className={`flex-1 px-3 py-4 text-sm transition-colors ${b === i ? "bg-champagne text-night" : "text-white/70 hover:text-white"}`}>{x.city}</button>
                                ))}
                            </div>
                            <div className="space-y-5 p-7 text-sm">
                                <p className="font-display text-2xl">{branch.tag}</p>
                                <p className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-champagne" />{branch.address}</p>
                                <div className="flex gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-champagne" /><div>{branch.hours.map((h) => <p key={h}>{h}</p>)}</div></div>
                                <p className="flex gap-3"><Phone size={18} className="shrink-0 text-champagne" /><a href={`tel:${siteConfig.phoneLink}`}>{siteConfig.phone}</a></p>
                                <p className="flex gap-3"><Mail size={18} className="shrink-0 text-champagne" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
                            </div>
                            <iframe title={`Map of ${branch.city} studio`} loading="lazy" className="h-56 w-full grayscale" referrerPolicy="no-referrer-when-downgrade"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(branch.map)}&output=embed`} />
                        </div>
                        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 rounded-[2rem] bg-pearl p-6 transition-colors hover:bg-mist">
                            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-7 w-7" /></span>
                            <span><span className="block font-display text-xl">Need quick assistance?</span><span className="text-sm text-ink/65">Chat with us on WhatsApp for instant booking and queries.</span></span>
                        </a>
                    </aside>
                </Container>
            </section>
        </>
    );
}
