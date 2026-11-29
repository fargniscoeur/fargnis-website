/* =====================================================================
   FARGNIS CŒUR — SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change words, prices,
   dates, contact details, delivery info or products.

   Tips
   - Keep the quotes "like this" around text.
   - Keep the commas at the end of lines.
   - Save the file, then refresh the website to see your change.
   - Placeholders in curly brackets, like {deliveryTime}, are filled in
     automatically from the values further down in this file.
   ===================================================================== */

window.SITE = {

  /* ------------------------------------------------------------------
     BRAND
     ------------------------------------------------------------------ */
  brand: {
    name: "Fargnis Cœur",
    wordmarkTop: "FARGNIS",      // spaced serif capitals in the header
    wordmarkBottom: "Cœur",      // elegant italic under it
    logo: "images/logo.png",
    pageTitle: "Fargnis Cœur — Doodle Canvas Tote",
    metaDescription: "Soft, girly doodle canvas totes by Fargnis Cœur. Free cloud keychain with every bag. Cash on Delivery all over Pakistan."
  },

  /* ------------------------------------------------------------------
     CONTACT
     whatsappNumber: digits only, with country code, no + or spaces.
     ------------------------------------------------------------------ */
  contact: {
    whatsappNumber: "923314273813",
    whatsappDisplay: "+92 331 4273813",
    instagramHandle: "@hello.fargnis",
    instagramUrl: "https://instagram.com/hello.fargnis"
  },

  /* ------------------------------------------------------------------
     DELIVERY & PAYMENT
     Leave a value empty ("") to hide it on the website.
     Fill it in, e.g. deliveryTime: "3 to 5 working days", and it
     will appear automatically.
     ------------------------------------------------------------------ */
  delivery: {
    cashOnDelivery: "Cash on Delivery all over Pakistan",
    deliveryCharges: "",   // e.g. "Rs 250 all over Pakistan"
    deliveryTime: "",      // e.g. "3 to 5 working days"
    advancePayment: ""     // e.g. "Rs 300 advance, rest on delivery"
  },

  /* ------------------------------------------------------------------
     HEADER MENU  (text shown → section it jumps to)
     ------------------------------------------------------------------ */
  menu: [
    { label: "Shop",        link: "#shop" },
    { label: "What fits",   link: "#inside" },
    { label: "How to order", link: "#order" },
    { label: "FAQ",         link: "#faq" }
  ],

  /* ------------------------------------------------------------------
     HERO (the first thing people see)
     ------------------------------------------------------------------ */
  hero: {
    image: "images/pink/7.jpg",   // use a tall photo (about 5:6) so it fills the arch
    eyebrow: "New · The Doodle Canvas Tote",
    title: "Little doodles,\nbig heart.",
    text: "A soft canvas tote for your everyday, made to carry your whole day, with a free cloud keychain to keep you company.",
    button: "Shop the Tote",
    buttonLink: "#shop"
  },

  /* ------------------------------------------------------------------
     PRODUCT SECTION LABELS
     ------------------------------------------------------------------ */
  productText: {
    sectionEyebrow: "The collection",
    colourLabel: "Colour",
    detailsTitle: "Details",
    videoTitle: "What's in my bag",
    videoText: "A peek at everything it carries.",
    soundOn: "Sound on",
    soundOff: "Sound off",
    orderWhatsApp: "Order on WhatsApp",
    orderInstagram: "Order via Instagram DM",
    deliveryChargesLabel: "Delivery charges",
    deliveryTimeLabel: "Delivery time",
    advancePaymentLabel: "Advance payment"
  },

  /* ------------------------------------------------------------------
     PRODUCTS
     To add a new product later, copy everything from one { to its
     matching }, paste it after a comma, and change the details.
     ------------------------------------------------------------------ */
  products: [
    {
      id: "doodle-tote",
      name: "Doodle Canvas Tote",
      tagline: "Canvas doodle-print tote for everyday",

      // Prices in Pakistani Rupees (numbers only, no commas)
      regularPrice: 2799,

      // Launch offer. It switches off by itself after endsAt, and then
      // only the regular price is shown.
      // endsAt uses Pakistan time (+05:00). To remove the offer now,
      // set enabled: false.
      offer: {
        enabled: true,
        price: 2499,
        endsAt: "2027-01-15T23:59:59+05:00",
        note: "Launch offer till 15 January"
      },

      // Small line shown near the price (always). Set to "" to hide it.
      stockNote: "Limited batch, once it's gone, it's gone",

      // Free gift that comes with EVERY bag
      freeGift: {
        badge: "Free cloud keychain with every bag",
        image: "images/keychain.jpg"
      },

      details: [
        "Canvas doodle-print tote",
        "Size approx. 15.5 x 10.5 inches, with a 4 inch base that expands to fit more",
        "14 inch handle drop, sits comfortably on the shoulder",
        "Main zip closure",
        "One roomy main compartment with soft inner lining",
        "Fits a laptop, notebooks and everyday essentials",
        "Free cloud keychain included"
      ],

      // Ready message for WhatsApp. {product} and {colour} are filled in.
      whatsappMessage: "Hi! I would like to order the {product} in {colour}.",

      // Which colour is selected when the page opens (use its id)
      defaultColour: "pink",

      // COLOURS
      // folder:     photos named 1.jpg, 2.jpg, 3.jpg ... (1 = main photo)
      // photoCount: how many photos are in the folder. If you add more
      //             photos (e.g. 10.jpg) the site also finds them by itself.
      // swatch:     the colour of the little round button
      colours: [
        { id: "black", name: "Black", swatch: "#2E2729", folder: "images/black", photoCount: 9, video: "videos/black.mp4.mp4" },
        { id: "pink",  name: "Pink",  swatch: "#F2B6C3", folder: "images/pink",  photoCount: 8, video: "videos/pink.mp4.mp4" },
        { id: "white", name: "White", swatch: "#FFFFFF", folder: "images/white", photoCount: 7, video: "videos/white.mp4.mp4" }
      ]
    }
  ],

  /* ------------------------------------------------------------------
     WHAT FITS INSIDE
     ------------------------------------------------------------------ */
  inside: {
    eyebrow: "Roomy & soft",
    title: "What fits inside",
    text: "Your laptop, notebooks and all your little things — carry everything you need for the day in one pretty bag.",
    images: [
      { src: "images/inside-pink.jpg",  alt: "Pink Doodle Canvas Tote packed with everyday essentials" },
      { src: "images/inside-white.jpg", alt: "White Doodle Canvas Tote packed with everyday essentials" },
      { src: "images/inside-black.jpg", alt: "Black Doodle Canvas Tote packed with everyday essentials" }
    ]
  },

  /* ------------------------------------------------------------------
     WHAT YOU GET
     ------------------------------------------------------------------ */
  whatYouGet: {
    eyebrow: "A little gift from us",
    title: "What you get",
    text: "Every tote comes with a free fluffy cloud plush keychain — always, not just during the offer. Clip it on your bag and let it smile at you all day.",
    items: [
      "1 Doodle Canvas Tote in your colour",
      "1 cloud plush keychain — free ☁︎"
    ],
    image: "images/keychain.jpg"
  },

  /* ------------------------------------------------------------------
     HOW TO ORDER (3 steps)
     ------------------------------------------------------------------ */
  howToOrder: {
    eyebrow: "Easy as 1, 2, 3",
    title: "How to order",
    steps: [
      { title: "Choose your colour", text: "Pick Black, Pink or White — the one that feels like you." },
      { title: "Message us", text: "Send us a message on WhatsApp or Instagram DM with your colour, name, city and address." },
      { title: "Pay on delivery", text: "We pack it with love and you pay cash when your bag arrives." }
    ]
  },

  /* ------------------------------------------------------------------
     FAQ
     answer:   the normal answer.
     fallback: used instead when a {placeholder} in the answer is
               still empty in the DELIVERY settings above.
     extra:    an extra sentence shown only when its placeholder is filled.
     ------------------------------------------------------------------ */
  faq: {
    title: "Questions",
    items: [
      {
        question: "Do you offer Cash on Delivery?",
        answer: "Yes! We offer Cash on Delivery all over Pakistan. You pay when your bag arrives.",
        extra: "Advance payment: {advancePayment}."
      },
      {
        question: "How long does delivery take?",
        answer: "Delivery usually takes {deliveryTime}, anywhere in Pakistan.",
        fallback: "Send us a message on WhatsApp or Instagram with your city and we'll let you know the delivery time.",
        extra: "Delivery charges: {deliveryCharges}."
      },
      {
        question: "How do I order?",
        answer: "Tap \"Order on WhatsApp\" or send us a DM on Instagram {instagram} with your colour, name, phone number and full address. We'll confirm your order right away."
      },
      {
        question: "Can I see more photos?",
        answer: "Of course! Check our Instagram {instagram} or message us on WhatsApp {whatsapp} and we'll happily send more photos and videos."
      }
    ]
  },

  /* ------------------------------------------------------------------
     FOOTER
     ------------------------------------------------------------------ */
  footer: {
    line: "Made with love in Pakistan.",
    copyright: "© {year} Fargnis Cœur"
  }
};
