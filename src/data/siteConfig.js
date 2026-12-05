export const siteConfig = {
    name: "Pearl White Hair Studio",
    shortName: "Pearl White",

    phone: "+91 77364 24435",
    phoneLink: "+917736424435",

    whatsappNumber: "917736424435",
    whatsappMessage:
        "Hello Pearl White Hair Studio! I would like to know more about your services.",

    location: "Alappuzha, Kerala, India",

    logo: "/assets/images/logo.png",

    email: "info@pearlwhite.in",
    website: "https://www.pearlwhite.in",
    instagram: "https://www.instagram.com/pearlwhite_hairstudio/",
    facebook: "https://www.facebook.com/pearlwhitemakeupstudio",
    youtube: "https://www.youtube.com/@PearlWhiteHairStudio",
};

export const navigation = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    {
        label: "Hair Services",
        path: "/hair-services",
        children: [
            { label: "All Hair Services", path: "/hair-services" },
            { label: "Straightening", path: "/hair-services#straightening" },
            { label: "Smoothening", path: "/hair-services#smoothening" },
            { label: "Hair Botox", path: "/hair-services#hair-botox" },
            { label: "Hair Coloring", path: "/hair-services#hair-coloring" },
        ],
    },
    {
        label: "Skin & Beauty",
        path: "/skin-beauty",
        children: [
            { label: "All Beauty Services", path: "/skin-beauty" },
            { label: "Facial & HydraFacial", path: "/skin-beauty#facial" },
            { label: "Threading", path: "/skin-beauty#threading" },
            { label: "Waxing", path: "/skin-beauty#waxing" },
            { label: "Manicure & Pedicure", path: "/skin-beauty#nail-care" },
        ],
    },
    { label: "Hair Extensions", path: "/hair-extensions" },
    { label: "Makeup", path: "/makeup" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
];

export const footerServices = [
    { label: "Hair Straightening", path: "/hair-services#straightening" },
    { label: "Hair Smoothening", path: "/hair-services#smoothening" },
    { label: "Hair Botox", path: "/hair-services#hair-botox" },
    { label: "Hair Coloring", path: "/hair-services#hair-coloring" },
    { label: "Facial & HydraFacial", path: "/skin-beauty#facial" },
    { label: "Hair Extensions", path: "/hair-extensions" },
    { label: "Bridal Makeup", path: "/makeup#bridal" },
];

export const branches = [
    { id: "alappuzha", city: "Alappuzha", tag: "Flagship studio",
      address: "2nd Floor, P A Hariz Arcade, Vellakkinar, Alappuzha – 688001",
      hours: ["Mon – Sat: 10:00 AM – 8:00 PM", "Sun: 11:00 AM – 6:00 PM"],
      map: "P A Hariz Arcade, Vellakkinar, Alappuzha" },
    { id: "ernakulam", city: "Ernakulam", tag: "Oberon Mall",
      address: "3rd Floor, Oberon Mall, Edappally, Ernakulam, Kerala",
      hours: ["Mon – Sun: 10:00 AM – 9:00 PM"],
      map: "Oberon Mall, Edappally, Ernakulam" },
    { id: "sharjah", city: "Sharjah", tag: "United Arab Emirates",
      address: "Sharjah, United Arab Emirates (full address to be updated)",
      hours: ["Daily: 10:00 AM – 10:00 PM"],
      map: "Sharjah, United Arab Emirates" },
];

export const whatsappUrl = (msg = siteConfig.whatsappMessage) =>
    `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
