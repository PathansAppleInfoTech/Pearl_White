import { img } from "./images";

export const hairServices = [
    { id: "straightening", icon: "Waves", title: "Hair Straightening", img: img.hair2,
      text: "Sleek, glass-smooth lengths that hold through humid Kerala weather, with formulas chosen for your hair's texture and history.",
      points: ["Long-lasting, silky finish", "Gentle, low-damage formulas", "Aftercare routine included"] },
    { id: "smoothening", icon: "Droplets", title: "Hair Smoothening", img: img.hair1,
      text: "Tame frizz and keep natural movement. Smoothening softens the hair while leaving body and bounce intact.",
      points: ["Frizz control for months", "Natural, flowing movement", "Suits most hair types"] },
    { id: "hair-botox", icon: "Sparkles", title: "Hair Botox", img: img.hair3,
      text: "A deep-repair treatment that fills damaged strands, restores shine and brings tired hair back to life.",
      points: ["Repairs damage and breakage", "Instant shine and softness", "Ideal before colour or events"] },
    { id: "hair-coloring", icon: "Palette", title: "Hair Coloring & Highlights", img: img.hair4,
      text: "From soft balayage to bold fashion shades, our colourists blend tones that suit your skin and keep hair healthy.",
      points: ["Global colour, highlights, balayage", "Premium ammonia-free options", "Colour-care guidance"] },
    { id: "cut-styling", icon: "Scissors", title: "Haircut & Styling", img: img.salon2,
      text: "Precision cuts and styling shaped around your face, lifestyle and the way you like to wear your hair.",
      points: ["Consultation before every cut", "Blow-dry and occasion styling", "Layers, fringes, trims and more"] },
    { id: "hair-spa", icon: "Flower2", title: "Hair Spa & Hair Fall Care", img: img.hair5,
      text: "Scalp-first care with deep conditioning and targeted treatments to reduce hair fall and strengthen roots.",
      points: ["Scalp analysis", "Nourishing spa rituals", "Hair fall treatment plans"] },
];

export const skinServices = [
    { id: "facial", icon: "Sparkles", title: "Facial & HydraFacial", img: img.skin2,
      text: "Deep cleansing, hydration and glow facials, plus HydraFacial for visibly fresher skin from the first session.",
      points: ["Deep cleansing and glow facials", "HydraFacial and anti-ageing care", "Plans matched to your skin type"] },
    { id: "threading", icon: "Feather", title: "Threading", img: img.skin1,
      text: "Clean, precise brows and facial threading by gentle hands, shaped to frame your features.",
      points: ["Eyebrow shaping", "Upper lip, chin and full face", "Quick and hygienic"] },
    { id: "waxing", icon: "Sun", title: "Waxing", img: img.spa,
      text: "Smooth results with skin-friendly wax in a calm, hygienic setup for a comfortable experience.",
      points: ["Full body and partial waxing", "Sensitive-skin options", "Soothing aftercare"] },
    { id: "nail-care", icon: "Hand", title: "Manicure & Pedicure", img: img.nails,
      text: "Relaxing hand and foot care that leaves nails polished and skin soft, from classic to spa pedicures.",
      points: ["Classic and spa manicure", "Pedicure with foot massage", "Polish and nail finishing"] },
    { id: "body-care", icon: "Leaf", title: "Body Polishing & Spa", img: img.skin4,
      text: "Exfoliating, de-tanning and relaxing rituals that reveal an even, radiant glow.",
      points: ["Body polishing", "De-tan and pigmentation care", "Relaxation massage"] },
];

export const extensionTypes = [
    { title: "Permanent Extensions", text: "Long-lasting length and volume that moves like your own hair.", img: img.hair1 },
    { title: "Clip-in Extensions", text: "Instant length and volume when you want it, off when you don't.", img: img.hair3 },
    { title: "Ponytail Extensions", text: "A full, sleek ponytail in minutes for parties, weddings and every day.", img: img.hair4 },
    { title: "Wigs", text: "Natural-looking, comfortable wigs, fitted and styled by our team.", img: img.hair2 },
];

export const shades = [
    ["Jet Black", "#17130f"], ["Espresso", "#2e1f17"], ["Chestnut", "#5a3a26"],
    ["Caramel", "#8c5e3a"], ["Honey", "#b88a52"], ["Golden Blonde", "#d6b27a"], ["Ash Blonde", "#cdbca2"],
];

export const makeupLooks = [
    { id: "bridal", title: "Bridal Makeup", text: "Elegant, long-lasting looks for the most photographed day of your life.", img: img.bride },
    { id: "engagement", title: "Engagement Makeup", text: "Classic and contemporary looks that photograph beautifully.", img: img.makeup1 },
    { id: "party", title: "Party Makeup", text: "Stylish, confident makeup for parties, receptions and nights out.", img: img.makeup4 },
    { id: "special-events", title: "Special Events", text: "Customised looks for every celebration that matters to you.", img: img.makeup2 },
];

export const testimonials = [
    { name: "Anjana R.", service: "Hair smoothening", text: "My hair has never felt this soft. The team listened, explained every step, and the result still looks natural weeks later." },
    { name: "Fathima S.", service: "Bridal makeup", text: "I was nervous about my wedding look, but they kept me calm and made me feel beautiful. Every photo came out flawless." },
    { name: "Meera K.", service: "HydraFacial", text: "A spotless salon, gentle hands and a visible glow after one session. I book my facials here every month now." },
];
