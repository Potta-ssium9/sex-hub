const STORE_CONFIG = {
  storeName: "SEX HUB",
  safeTitle: "SH Store — Discreet Campus Wellness",
  tagline: "Fast, Discreet UCC Delivery • 100% Plain Packaging",
  currency: "GH₵",
  deliveryFee: 15,
  whatsappBaseUrl: "https://wa.me/233558596872",
  adminPin: "MUSTAPHA",
  paymentPolicy: "Payment Before Delivery",
  paymentDetails: "Mobile Money (MTN MoMo / Telecel Cash) — Confirm payment details and send screenshot on WhatsApp after placing your order.",
  discreetNote: "Delivered in plain, unbranded packaging for total privacy.",
  logoImage: "images/logo.png",
  faviconImage: "images/favicon.png",
  quickExitIcon: "images/quick-exit.png",
  adminIcon: "images/admin-icon.png",
  banners: [
    {
      image: "images/banner-1.jpg",
      badge: "UCC EXPRESS • GH₵ 15 DELIVERY",
      title: "Discreet Drop-Off to Halls & Hostels",
      subtitle: "Skip awkward pharmacy counters with plain, private packaging.",
      theme: "banner-plum"
    },
    {
      image: "images/banner-2.jpg",
      badge: "ALL KINDS & FLAVOURS",
      title: "Condoms, Lubes & Contraceptives",
      subtitle: "Student-friendly packs ready for fast campus dispatch.",
      theme: "banner-rose"
    },
    {
      image: "images/banner-3.jpg",
      badge: "18+ PRIVATE WELLNESS",
      title: "Tests, Stamina & Intimate Care",
      subtitle: "Order on WhatsApp in seconds with zero judgment.",
      theme: "banner-gold"
    }
  ]
};

const LOCATIONS = [
  "Valco Hall",
  "Casely Hayford (Casford) Hall",
  "Atlantic (ATL) Hall",
  "Adehye Hall",
  "Oguaa Hall",
  "Kwame Nkrumah Hall",
  "Superannuation (SRC) Hall",
  "PSI / Valco Trust",
  "Amamoma",
  "Ayensu",
  "Kwaprow",
  "Apewosika",
  "Duakor",
  "Kokoado",
  "Science / New Site",
  "Old Site",
  "Pedu Junction / Abura",
  "Custom Hostel / Landmark"
];

const MENU_ITEMS = [
  {
    id: "kiss-condoms-pack-of-3",
    name: "Kiss Condoms (Pack of 3)",
    category: "Condoms",
    price: 10,
    popular: true,
    inStock: true,
    image: "images/kiss-condoms-pack-of-3.jpg",
    description: "Campus pack of 3 latex condoms."
  },
  {
    id: "kiss-strawberry-flavoured-condoms-pack-of-3",
    name: "Kiss Strawberry Flavoured Condoms (Pack of 3)",
    category: "Condoms",
    price: 12,
    popular: true,
    inStock: true,
    image: "images/kiss-strawberry-flavoured-condoms-pack-of-3.jpg",
    description: "Strawberry-flavoured pack of 3 condoms."
  },
  {
    id: "kiss-flavoured-studded-condoms-pack-of-3",
    name: "Kiss Flavoured / Studded Condoms (Pack of 3)",
    category: "Condoms",
    price: 12,
    popular: true,
    inStock: true,
    image: "images/kiss-flavoured-studded-condoms-pack-of-3.jpg",
    description: "Flavoured and studded pack of 3 condoms."
  },
  {
    id: "fiesta-classic-condoms-pack-of-3",
    name: "Fiesta Classic Condoms (Pack of 3)",
    category: "Condoms",
    price: 12,
    popular: false,
    inStock: true,
    image: "images/fiesta-classic-condoms-pack-of-3.jpg",
    description: "Classic pack of 3 condoms."
  },
  {
    id: "fiesta-party-pack-12-condoms",
    name: "Fiesta Party Pack (12 Condoms)",
    category: "Condoms",
    price: 30,
    popular: true,
    inStock: true,
    image: "images/fiesta-party-pack-12-condoms.jpg",
    description: "Campus pack of 12 condoms."
  },
  {
    id: "ebony-condoms-pack-of-3",
    name: "Ebony Condoms (Pack of 3)",
    category: "Condoms",
    price: 10,
    popular: false,
    inStock: true,
    image: "images/ebony-condoms-pack-of-3.jpg",
    description: "Pack of 3 condoms."
  },
  {
    id: "durex-extra-safe-condoms-pack-of-3-and-12",
    name: "Durex Extra Safe Condoms (Pack of 3 & 12)",
    category: "Condoms",
    price: 35,
    popular: true,
    inStock: true,
    image: "images/durex-extra-safe-condoms-pack-of-3-and-12.jpg",
    description: "Extra safe condoms pack."
  },
  {
    id: "durex-thin-feel-condoms",
    name: "Durex Thin Feel Condoms",
    category: "Condoms",
    price: 35,
    popular: false,
    inStock: true,
    image: "images/durex-thin-feel-condoms.jpg",
    description: "Thin feel condoms."
  },
  {
    id: "durex-pleasure-max-condoms",
    name: "Durex Pleasure Max Condoms",
    category: "Condoms",
    price: 40,
    popular: true,
    inStock: true,
    image: "images/durex-pleasure-max-condoms.jpg",
    description: "Pleasure max condoms."
  },
  {
    id: "durex-performax-intense-pack-of-3",
    name: "Durex Performax Intense (Pack of 3)",
    category: "Condoms",
    price: 45,
    popular: true,
    inStock: true,
    image: "images/durex-performax-intense-pack-of-3.jpg",
    description: "Pack of 3 intense condoms."
  },
  {
    id: "rough-rider-condoms",
    name: "Rough Rider Condoms",
    category: "Condoms",
    price: 25,
    popular: false,
    inStock: true,
    image: "images/rough-rider-condoms.jpg",
    description: "Rough Rider condoms."
  },
  {
    id: "contempo-condoms",
    name: "Contempo Condoms",
    category: "Condoms",
    price: 20,
    popular: false,
    inStock: true,
    image: "images/contempo-condoms.jpg",
    description: "Contempo condoms."
  },
  {
    id: "postinor-2-emergency-contraceptive",
    name: "Postinor-2 Emergency Contraceptive",
    category: "Contraceptives",
    price: 45,
    popular: true,
    inStock: true,
    image: "images/postinor-2-emergency-contraceptive.jpg",
    description: "Emergency contraceptive."
  },
  {
    id: "lydia-postpil",
    name: "Lydia Postpil",
    category: "Contraceptives",
    price: 25,
    popular: false,
    inStock: true,
    image: "images/lydia-postpil.jpg",
    description: "Emergency contraceptive."
  },
  {
    id: "levon-2",
    name: "Levon-2",
    category: "Contraceptives",
    price: 30,
    popular: false,
    inStock: true,
    image: "images/levon-2.jpg",
    description: "Emergency contraceptive."
  },
  {
    id: "lydia-daily-oral-contraceptive-pill",
    name: "Lydia Daily Oral Contraceptive Pill",
    category: "Contraceptives",
    price: 20,
    popular: false,
    inStock: true,
    image: "images/lydia-daily-oral-contraceptive-pill.jpg",
    description: "Daily oral contraceptive pill."
  },
  {
    id: "one-step-rapid-home-pregnancy-test-strip-or-cassette",
    name: "One-Step / Rapid Home Pregnancy Test Strip or Cassette",
    category: "Pregnancy Tests",
    price: 15,
    popular: true,
    inStock: true,
    image: "images/one-step-rapid-home-pregnancy-test-strip-or-cassette.jpg",
    description: "Home pregnancy test strip or cassette."
  },
  {
    id: "one-step-midstream-pregnancy-test-kit",
    name: "One-Step Midstream Pregnancy Test Kit",
    category: "Pregnancy Tests",
    price: 20,
    popular: false,
    inStock: true,
    image: "images/one-step-midstream-pregnancy-test-kit.jpg",
    description: "Midstream home pregnancy test kit."
  },
  {
    id: "clearblue-pregnancy-test-kit",
    name: "Clearblue Pregnancy Test Kit",
    category: "Pregnancy Tests",
    price: 55,
    popular: false,
    inStock: true,
    image: "images/clearblue-pregnancy-test-kit.jpg",
    description: "Home pregnancy test kit."
  },
  {
    id: "fiesta-gel-40ml",
    name: "Fiesta Gel (40ml)",
    category: "Lubricants",
    price: 30,
    popular: true,
    inStock: true,
    image: "images/fiesta-gel-40ml.jpg",
    description: "Personal lubricant gel 40ml."
  },
  {
    id: "de-lubricant-50ml",
    name: "D&E Lubricant (50ml)",
    category: "Lubricants",
    price: 35,
    popular: false,
    inStock: true,
    image: "images/de-lubricant-50ml.jpg",
    description: "Personal lubricant 50ml."
  },
  {
    id: "k-y-jelly-water-based-lubricant-50g",
    name: "K-Y Jelly Water-Based Lubricant (50g)",
    category: "Lubricants",
    price: 50,
    popular: true,
    inStock: true,
    image: "images/k-y-jelly-water-based-lubricant-50g.jpg",
    description: "Water-based personal lubricant 50g."
  },
  {
    id: "k-y-knect-lubricant",
    name: "K-Y Knect Lubricant",
    category: "Lubricants",
    price: 55,
    popular: false,
    inStock: true,
    image: "images/k-y-knect-lubricant.jpg",
    description: "Personal lubricant."
  },
  {
    id: "durex-play-strawberry-lube-50ml",
    name: "Durex Play Strawberry Lube (50ml)",
    category: "Lubricants",
    price: 75,
    popular: true,
    inStock: true,
    image: "images/durex-play-strawberry-lube-50ml.jpg",
    description: "Strawberry personal lubricant 50ml."
  },
  {
    id: "durex-play-gel-50ml",
    name: "Durex Play Gel (50ml)",
    category: "Lubricants",
    price: 70,
    popular: false,
    inStock: true,
    image: "images/durex-play-gel-50ml.jpg",
    description: "Personal lubricant gel 50ml."
  },
  {
    id: "durex-2-in-1-massage-gel-200ml",
    name: "Durex 2-in-1 Massage Gel (200ml)",
    category: "Lubricants",
    price: 110,
    popular: false,
    inStock: true,
    image: "images/durex-2-in-1-massage-gel-200ml.jpg",
    description: "2-in-1 massage gel 200ml."
  },
  {
    id: "herbal-vitality-and-stamina-capsules-pack-of-2",
    name: "Herbal Vitality & Stamina Capsules (Pack of 2)",
    category: "Stamina & Care",
    price: 60,
    popular: false,
    inStock: true,
    image: "images/herbal-vitality-and-stamina-capsules-pack-of-2.jpg",
    description: "Pack of 2 capsules."
  },
  {
    id: "long-lasting-delay-spray-15ml",
    name: "Long-Lasting Delay Spray (15ml)",
    category: "Stamina & Care",
    price: 85,
    popular: false,
    inStock: true,
    image: "images/long-lasting-delay-spray-15ml.jpg",
    description: "Delay spray 15ml."
  },
  {
    id: "delay-sprays-and-performance-stamina-packs",
    name: "Delay Sprays & Performance / Stamina Packs",
    category: "Stamina & Care",
    price: 80,
    popular: false,
    inStock: true,
    image: "images/delay-sprays-and-performance-stamina-packs.jpg",
    description: "Delay sprays and performance packs."
  },
  {
    id: "gentle-ph-balanced-intimate-wash-150ml",
    name: "Gentle pH-Balanced Intimate Wash (150ml)",
    category: "Stamina & Care",
    price: 65,
    popular: false,
    inStock: true,
    image: "images/gentle-ph-balanced-intimate-wash-150ml.jpg",
    description: "Intimate wash 150ml."
  },
  {
    id: "gentle-intimate-wash-and-wipes",
    name: "Gentle Intimate Wash & Wipes",
    category: "Stamina & Care",
    price: 70,
    popular: false,
    inStock: true,
    image: "images/gentle-intimate-wash-and-wipes.jpg",
    description: "Intimate wash and wipes."
  }
];
