// All salon content lives here. Change names, prices, phone numbers and text in this file only.
// After a change, every page rebuilds its static sections from this file (see scripts/inject-content.mjs).

export const salon = {
  name: "Nazm",
  fullName: "Nazm Salon & Studio",
  tagline: "Hair, skin and occasion looks in Gulberg, Lahore.",
  city: "Lahore",
  phoneDisplay: "0300 000 0000",
  phoneLink: "923000000000", // digits only, with country code
  whatsapp: "923000000000", // digits only, with country code
  instagram: "nazm.salon",
  address: ["12-C, MM Alam Road", "Gulberg III, Lahore"],
  mapQuery: "MM Alam Road, Gulberg III, Lahore",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=74.3400%2C31.5140%2C74.3700%2C31.5350&layer=mapnik&marker=31.5245%2C74.3550",
  hours: [
    { days: "Monday – Saturday", time: "11 am – 9 pm" },
    { days: "Sunday", time: "By appointment" },
  ],
  sampleNote:
    "Nazm is a sample brand for this demo. A real site for your salon carries your own name, prices, photos and WhatsApp number.",
};

export const navItems = [
  { id: "home", label: "Home", href: "/index.html" },
  { id: "services", label: "Services", href: "/services.html" },
  { id: "lookbook", label: "Lookbook", href: "/lookbook.html" },
  { id: "team", label: "Team", href: "/team.html" },
  { id: "contact", label: "Visit", href: "/contact.html" },
];

export const serviceGroups = ["Hair", "Bridal & Makeup", "Skin & Nails", "Gents"];

// One card per group on the home page, and the anchor id of its block on the Services page.
export const groupInfo = {
  Hair: {
    slug: "hair",
    image: "/images/haircut.jpg",
    alt: "Stylist combing a client's long brown hair in the salon chair",
    blurb: "Cuts, colour, keratin and a blow-dry that holds its shape.",
  },
  "Bridal & Makeup": {
    slug: "bridal-makeup",
    image: "/images/bridal.jpg",
    alt: "Bride in a red embroidered outfit with gold and green jewellery and finished bridal makeup",
    blurb: "Nikkah, baraat and party looks made to last from morning to late night.",
  },
  "Skin & Nails": {
    slug: "skin-nails",
    image: "/images/facial.jpg",
    alt: "Beautician brushing a facial mask onto a relaxed client's face",
    blurb: "Facials, waxing, mani-pedi and gel extensions in a calm room.",
  },
  Gents: {
    slug: "gents",
    image: "/images/barber.jpg",
    alt: "Barber shaping a client's beard with clippers in the gents' corner",
    blurb: "Sharp cuts, beard sculpts and charcoal facials in a separate corner.",
  },
};

export const ticker = [
  "Bridal makeup",
  "Balayage & gloss",
  "Keratin",
  "Glow facials",
  "Gel nails",
  "Beard sculpt",
  "Mehndi",
  "Party blow-dry",
];

export const stats = [
  { value: 12, suffix: "+", label: "Years in Gulberg" },
  { value: 6000, suffix: "+", label: "Clients looked after" },
  { value: 18, suffix: "", label: "Services on the menu" },
];

export const values = [
  {
    title: "Prices you can see",
    text: "The rate card is the same for everyone. No surprise add-ons at the counter.",
  },
  {
    title: "Clean tools, every time",
    text: "Tools are sanitised between clients, and single-use items are used where it matters.",
  },
  {
    title: "Original products",
    text: "We work with trusted professional colour, skincare and nail brands.",
  },
  {
    title: "Time for you",
    text: "Appointments are spaced out, so you are not left waiting under a dryer.",
  },
];

export const processSteps = [
  {
    title: "Message on WhatsApp",
    text: "Send the services you want, or ask for advice. The front desk replies with open times.",
  },
  {
    title: "Free consultation",
    text: "We check your hair and skin, and confirm the final price before we start.",
  },
  {
    title: "Your appointment",
    text: "Come in and sit back. Colour and bridal work get enough time, so nothing feels rushed.",
  },
  {
    title: "Aftercare",
    text: "You leave with simple care tips and a reminder when your next visit is due.",
  },
];

export const services = [
  // Hair
  {
    id: "cut-finish",
    group: "Hair",
    name: "Cut & Finish",
    note: "Consultation, wash, cut and blow-dry",
    minutes: 45,
    price: 3500,
    from: false,
  },
  {
    id: "balayage",
    group: "Hair",
    name: "Balayage & Gloss",
    note: "Hand-painted colour with a shine finish",
    minutes: 180,
    price: 18000,
    from: true,
  },
  {
    id: "keratin",
    group: "Hair",
    name: "Keratin Treatment",
    note: "Frizz control that lasts up to four months",
    minutes: 150,
    price: 15000,
    from: true,
  },
  {
    id: "hair-spa",
    group: "Hair",
    name: "Deep Conditioning Spa",
    note: "Steam mask for dry or coloured hair",
    minutes: 40,
    price: 4000,
    from: false,
  },
  {
    id: "party-blow",
    group: "Hair",
    name: "Party Blow-dry",
    note: "Volume curls or a sleek finish",
    minutes: 40,
    price: 3000,
    from: false,
  },

  // Bridal & Makeup
  {
    id: "bridal-baraat",
    group: "Bridal & Makeup",
    name: "Bridal Package — Baraat",
    note: "Makeup, hairstyle, draping and lashes",
    minutes: 240,
    price: 65000,
    from: true,
  },
  {
    id: "bridal-nikkah",
    group: "Bridal & Makeup",
    name: "Nikkah & Mehndi Look",
    note: "Soft bridal makeup with hairstyle",
    minutes: 180,
    price: 45000,
    from: true,
  },
  {
    id: "engagement",
    group: "Bridal & Makeup",
    name: "Engagement Makeup",
    note: "Camera-ready base and hairstyle",
    minutes: 90,
    price: 14000,
    from: false,
  },
  {
    id: "party-makeup",
    group: "Bridal & Makeup",
    name: "Party Makeup",
    note: "Evening look with lashes",
    minutes: 75,
    price: 8000,
    from: false,
  },
  {
    id: "mehndi",
    group: "Bridal & Makeup",
    name: "Mehndi Design (hands)",
    note: "Front-hand design in fresh henna",
    minutes: 60,
    price: 3500,
    from: true,
  },

  // Skin & Nails
  {
    id: "facial-glow",
    group: "Skin & Nails",
    name: "Signature Glow Facial",
    note: "Deep cleanse, brightening and massage",
    minutes: 60,
    price: 6500,
    from: false,
  },
  {
    id: "facial-hydra",
    group: "Skin & Nails",
    name: "Hydra Radiance Facial",
    note: "Hydration boost for dull or tired skin",
    minutes: 75,
    price: 9500,
    from: false,
  },
  {
    id: "mani-pedi",
    group: "Skin & Nails",
    name: "Mani-Pedi",
    note: "Classic manicure and pedicure with polish",
    minutes: 75,
    price: 4000,
    from: false,
  },
  {
    id: "gel-nails",
    group: "Skin & Nails",
    name: "Gel Nail Extensions",
    note: "Tips with gel colour of your choice",
    minutes: 90,
    price: 6000,
    from: true,
  },
  {
    id: "waxing",
    group: "Skin & Nails",
    name: "Full Arms & Legs Waxing",
    note: "Rica wax with a soothing lotion finish",
    minutes: 50,
    price: 4800,
    from: false,
  },

  // Gents
  {
    id: "gents-cut",
    group: "Gents",
    name: "Gents Cut & Wash",
    note: "Trim, wash and styling",
    minutes: 30,
    price: 2000,
    from: false,
  },
  {
    id: "gents-beard",
    group: "Gents",
    name: "Beard Sculpt",
    note: "Shape, trim and hot towel",
    minutes: 20,
    price: 1200,
    from: false,
  },
  {
    id: "gents-facial",
    group: "Gents",
    name: "Charcoal Facial",
    note: "Deep cleanse for city skin",
    minutes: 60,
    price: 3500,
    from: false,
  },
];

export const galleryFilters = [
  { id: "all", label: "All work" },
  { id: "bridal", label: "Bridal & Mehndi" },
  { id: "hair", label: "Hair" },
  { id: "makeup", label: "Makeup" },
  { id: "skin", label: "Skin & Nails" },
  { id: "gents", label: "Gents" },
  { id: "studio", label: "Studio" },
];

// The first four items also fill the bento grid on the home page.
export const gallery = [
  {
    src: "/images/bridal.jpg",
    alt: "Bride in a red embroidered outfit with gold and green jewellery and finished bridal makeup",
    caption: "Nikkah look with rose-gold eyes",
    tag: "Bridal",
    category: "bridal",
    shape: "tall",
  },
  {
    src: "/images/colour.jpg",
    alt: "Back view of long, glossy, waved brown hair after a colour and gloss service",
    caption: "Brunette gloss with soft waves",
    tag: "Hair colour",
    category: "hair",
    shape: "wide",
  },
  {
    src: "/images/makeup.jpg",
    alt: "Makeup artist finishing a client's base at a bright vanity with pink chairs",
    caption: "Party makeup at the vanity",
    tag: "Makeup",
    category: "makeup",
    shape: "third",
  },
  {
    src: "/images/mehndi.jpg",
    alt: "Both hands decorated with fresh, detailed floral mehndi",
    caption: "Fresh henna with fine detail",
    tag: "Mehndi",
    category: "bridal",
    shape: "fourth",
  },
  {
    src: "/images/nails.jpg",
    alt: "Nail artist painting a client's nails at a bright salon table",
    caption: "Mani-pedi with a fresh set",
    tag: "Nails",
    category: "skin",
    shape: "wide",
  },
  {
    src: "/images/haircut.jpg",
    alt: "Stylist combing through a client's long brown hair in the salon chair",
    caption: "A cut that falls just right",
    tag: "Hair",
    category: "hair",
    shape: "third",
  },
  {
    src: "/images/facial.jpg",
    alt: "Beautician brushing a facial mask onto a relaxed client's face",
    caption: "Glow facial in progress",
    tag: "Skin",
    category: "skin",
    shape: "tall",
  },
  {
    src: "/images/barber.jpg",
    alt: "Barber shaping a bearded client's beard with clippers in the gents' corner",
    caption: "Beard sculpt with a hot towel",
    tag: "Gents",
    category: "gents",
    shape: "third",
  },
  {
    src: "/images/interior.jpg",
    alt: "Bright salon floor with styling chairs, tall mirrors and a round plum sofa",
    caption: "Our main floor in Gulberg",
    tag: "Studio",
    category: "studio",
    shape: "wide",
  },
  {
    src: "/images/station.jpg",
    alt: "Styling station with a round ring-light mirror, black chair and product bottles",
    caption: "Ring-light station, ready for you",
    tag: "Studio",
    category: "studio",
    shape: "third",
  },
];

export const stylists = [
  {
    name: "Ayesha Khan",
    role: "Bridal & Makeup",
    years: 12,
    line: "Twelve years of bridal work, trained in Lahore and Dubai. Known for soft, long-wear bases.",
    tags: ["Nikkah", "Baraat", "Soft glam"],
  },
  {
    name: "Sara Malik",
    role: "Hair Colour",
    years: 9,
    line: "Balayage, colour correction and gloss. She reads your hair before she picks a shade.",
    tags: ["Balayage", "Colour correction", "Gloss"],
  },
  {
    name: "Hina Qureshi",
    role: "Skin & Nails",
    years: 8,
    line: "Facials, nails and waxing with a gentle, no-rush hand.",
    tags: ["Facials", "Gel nails", "Waxing"],
  },
  {
    name: "Bilal Ahmed",
    role: "Gents Grooming",
    years: 10,
    line: "Sharp cuts and beard work in the gents' corner, finished with a hot towel.",
    tags: ["Beard sculpt", "Fades", "Charcoal facial"],
  },
];

export const reviews = [
  {
    quote:
      "My nikkah makeup lasted from the morning to the last dua. The team kept me calm and on time.",
    name: "Mahrukh A.",
    area: "DHA, Lahore",
  },
  {
    quote:
      "Sara fixed a box-dye disaster and gave me the softest caramel balayage. Worth every rupee.",
    name: "Zoya T.",
    area: "Johar Town, Lahore",
  },
  {
    quote:
      "Clean tools, honest prices on WhatsApp, and no waiting. My mother and I go every month.",
    name: "Fatima R.",
    area: "Model Town, Lahore",
  },
  {
    quote:
      "I messaged at midnight for a keratin slot and had a time by morning. My hair has never felt this smooth.",
    name: "Sana M.",
    area: "Gulberg, Lahore",
  },
  {
    quote:
      "Took my brother for a beard sculpt and stayed for a mani-pedi myself. Calm, clean and fairly priced.",
    name: "Areeba K.",
    area: "Lahore Cantt",
  },
  {
    quote:
      "The mehndi artist understood exactly the design I wanted from a blurry photo. It darkened beautifully.",
    name: "Nimra S.",
    area: "Askari X, Lahore",
  },
];

export const faqs = [
  {
    q: "Can I walk in without an appointment?",
    a: "Yes, anytime before 6 pm on weekdays. Evenings and weekends fill fast, so a WhatsApp message saves you a wait.",
  },
  {
    q: "Do you offer bridal trials?",
    a: "Yes. A trial is Rs 8,000 and takes 60 to 90 minutes. Book it at least two weeks before your event date.",
  },
  {
    q: "How do I confirm a slot?",
    a: "Send your chosen services on WhatsApp. Our front desk replies with open times and confirms your slot. No payment is needed to request a slot.",
  },
  {
    q: "What should I bring to a colour appointment?",
    a: "Bring one or two photos of the shade you like, and tell us about any previous colour or straightening. We check your hair first, then confirm the price.",
  },
  {
    q: "Do you use original products?",
    a: "Yes. We use professional colour, skincare and nail brands, and we can show you the product before we open it.",
  },
  {
    q: "Can I book for a bride plus family?",
    a: "Yes. Send the number of people and the event date on WhatsApp. For bridal groups we reserve enough team members and time for everyone.",
  },
];
