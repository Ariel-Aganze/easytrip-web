/* ------------------------------------------------------------------ *
 * Rich-text helpers for the simple prose pages (about, terms, etc.)  *
 * A paragraph is an array of "runs": a plain string, a link, or bold. *
 * ------------------------------------------------------------------ */
type Run = string | { href: string; label: string } | { b: string };
type ArticleNode = { h: string } | { p: Run[] };
export type Article = { title: string; intro: string; body: ArticleNode[] };

// Forces each article to the `Article` type (so EN and FR share one shape).
const article = (a: Article): Article => a;

const en = {
  nav: {
    howItWorks: "How it works",
    pricing: "Pricing",
    forOperators: "For operators",
    login: "Log in",
    signup: "Sign up",
    logout: "Log out",
  },
  roles: {
    CUSTOMER: "Traveller",
    OPERATOR: "Operator",
    AGENT: "Agent",
    ADMIN: "Administrator",
  },
  hero: {
    badge: "Connecting East & Central Africa",
    title: "Go anywhere across the region — booked in seconds.",
    subtitle:
      "Compare regional buses, minibuses and private taxis across DRC, Rwanda, Uganda & Kenya. Pay by Mobile Money and get an instant QR e-ticket.",
    tabBus: "Bus & Minibus",
    tabPrivate: "Private taxi",
    origin: "Origin",
    destination: "Destination",
    date: "Travel date",
    passengers: "Passengers",
    originValue: "Goma, DRC",
    destinationValue: "Kigali, Rwanda",
    datePlaceholder: "Add a date",
    passengersValue: "1 passenger",
    teaser: "Compare every operator on your route",
    search: "Search trips",
    ticketTitle: "Sample e-ticket",
    ticketRoute: "Goma → Kigali · Bus VIP",
    preview: "Preview",
    passenger: "Passenger",
    seat: "Seat",
    seatValue: "14 (Window)",
    klass: "Class",
    offlinePass: "Offline QR pass",
    scanAtGate: "Scan at the boarding gate",
    paidMobileMoney: "Paid by Mobile Money",
    inclTaxes: "incl. taxes",
  },
  trust: {
    heading: "One search, every operator across East & Central Africa",
    subheading: "Cross-border intercity travel made simple and transparent.",
    countries: { CD: "DR Congo", RW: "Rwanda", UG: "Uganda", KE: "Kenya" },
    highlights: [
      { title: "4 countries", desc: "DRC, Rwanda, Uganda & Kenya — and growing." },
      { title: "Every operator", desc: "Buses, minibuses and taxis in one search." },
      { title: "Mobile Money", desc: "Pay with the network you already use." },
      { title: "Instant QR ticket", desc: "Valid at the gate, works offline." },
    ],
    partnersLabel: "MOBILE MONEY CHECKOUT PARTNERS",
  },
  how: {
    eyebrow: "Simple & instant",
    title: "How it works",
    subtitle: "From search to seat in four straightforward steps.",
    steps: [
      {
        title: "Search",
        desc: "Pick your origin, destination and date across DRC, Rwanda, Uganda and Kenya.",
        tag: "Multi-city lookup",
      },
      {
        title: "Compare & pick a seat",
        desc: "Sort by price, duration or rating, see live seat availability, and choose your seat.",
        tag: "Live seat map",
      },
      {
        title: "Pay with Mobile Money",
        desc: "Check out with M-Pesa, Airtel, MTN or Orange Money. Your seat is held while you pay.",
        tag: "Seat held while you pay",
      },
      {
        title: "Board with a QR ticket",
        desc: "Get your e-ticket instantly. Show the QR at the gate — one scan and you're checked in.",
        tag: "Offline gate access",
      },
    ],
  },
  features: {
    eyebrow: "Why EASYTRIP",
    title: "A search engine for getting there",
    subtitle: "Predictable, transparent regional travel — without the terminal chaos.",
    items: [
      {
        title: "Every operator, one place",
        desc: "Compare all companies on a route side by side — no more calling around.",
      },
      {
        title: "Live seat selection",
        desc: "See which seats are free and hold yours the moment you choose it.",
      },
      {
        title: "Instant offline QR ticket",
        desc: "Your ticket arrives the second payment clears, and scans at the gate without data.",
      },
      {
        title: "Secure Mobile Money",
        desc: "Pay with the network in your pocket, with automatic refunds on cancellations.",
      },
      {
        title: "Ratings you can trust",
        desc: "Only travellers who actually rode can rate punctuality, comfort and service.",
      },
      {
        title: "Cross-border ready",
        desc: "Goma to Kigali, Nairobi to Kampala — one account works across the region.",
      },
    ],
  },
  operators: {
    eyebrow: "For operators",
    title: "Turn your vehicles into a business that runs itself",
    subtitle:
      "Whether you run one Toyota Noah or a fleet of coaches, list your trips, fill your seats and get paid automatically.",
    perks: [
      { title: "Register in minutes", desc: "Add your vehicles and seat layouts, ready to sell." },
      { title: "Publish trips, set your prices", desc: "Schedule journeys and price them your way." },
      {
        title: "Get paid automatically",
        desc: "Revenue lands on your Mobile Money after every sale — no bank transfer.",
      },
      { title: "One dashboard", desc: "Track bookings, payouts and passenger manifests in real time." },
    ],
    ctaPrimary: "Become an operator",
    ctaSecondary: "See how it works",
    dash: {
      title: "Operator dashboard",
      sample: "Goma ↔ Kigali · sample",
      preview: "Preview",
      seatsSold: "seats sold",
      netToday: "net today",
      rating: "rating",
      payoutSent: "Payout sent",
      payoutDetail: "Booking BK-000182 · to M-Pesa",
    },
  },
  operator: {
    brand: "Operator portal",
    nav: {
      overview: "Overview",
      trips: "Trips",
      vehicles: "Vehicles",
      bookings: "Bookings",
      payouts: "Payouts",
      reviews: "Reviews",
      settings: "Settings",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    overview: {
      title: "Overview",
      subtitle: "Your trips, bookings and payouts at a glance.",
      publishTrip: "Publish a trip",
      seatsSoldToday: "Seats sold today",
      netRevenueToday: "Net revenue today",
      upcomingTrips: "Upcoming trips",
      confirmedBookings: "Confirmed bookings",
      upcomingSeatsTitle: "Seats on upcoming trips",
      seatsFilled: "filled",
      seatsLabel: "seats",
      payoutsTitle: "Payouts",
      payoutsPaid: "Paid out",
      payoutsPending: "Pending",
      totalsTitle: "All-time (confirmed)",
      totalsGross: "Gross sales",
      totalsNet: "Your earnings",
      totalsCommission: "Platform commission",
      totalsCancellations: "Cancellations",
      loadError: "We couldn't load your dashboard.",
      retry: "Try again",
      setupTitle: "Finish setting up your operator profile",
      setupText: "Add your company details and payout account to start selling trips.",
      setupCta: "Go to settings",
    },
    settings: {
      title: "Settings",
      statusTitle: "Account status",
      statusDraft: "Draft",
      statusPending: "Pending review",
      statusApproved: "Approved",
      statusRejected: "Changes needed",
      statusDraftHint: "Complete your profile and add a payout account, then submit for review.",
      statusPendingHint: "Your account is under review — we'll be in touch soon.",
      statusApprovedHint: "You're approved. You can publish and sell trips.",
      rejectionLabel: "Reviewer note",
      submitForReview: "Submit for review",
      submitting: "Submitting…",
      profileTitle: "Operator profile",
      createProfileTitle: "Create your operator profile",
      createProfileSubtitle: "Tell us about your transport business to get started.",
      operatorType: "Operator type",
      typeCompany: "Company",
      typeIndividual: "Individual",
      legalName: "Legal name",
      legalNameHint: "The registered name of your business, or your full name.",
      displayName: "Display name",
      displayNameHint: "Shown to travellers when they book.",
      country: "Country",
      selectCountry: "Select a country",
      address: "Address",
      contactEmail: "Contact email",
      contactPhone: "Contact phone",
      optional: "(optional)",
      keepPhoneHint: "Leave blank to keep the current number.",
      createProfile: "Create profile",
      saveProfile: "Save changes",
      saving: "Saving…",
      payoutTitle: "Payout accounts",
      payoutSubtitle: "Where your earnings are sent after each confirmed sale.",
      payoutEmpty: "No payout account yet. Add one below.",
      provider: "Provider",
      selectProvider: "Select a provider",
      mobileMoneyNumber: "Mobile Money number",
      accountName: "Account name",
      currency: "Currency",
      selectCurrency: "Select a currency",
      makeDefault: "Set as default",
      defaultBadge: "Default",
      verifiedBadge: "Verified",
      addPayout: "Add payout account",
      adding: "Adding…",
      loadError: "We couldn't load your settings.",
      retry: "Try again",
    },
    soonTitle: "Coming soon",
    soonText: "We're building this section — it'll appear here shortly.",
  },
  coverage: {
    eyebrow: "Coverage",
    title: "A growing network across the region",
    subtitle: "Starting in Central & East Africa and expanding, city by city.",
    mapAria: "Route network connecting Kinshasa, Bukavu, Goma, Kigali, Kampala and Nairobi",
    countries: { CD: "DR Congo", RW: "Rwanda", UG: "Uganda", KE: "Kenya" },
  },
  app: {
    eyebrow: "Always with you",
    title: "Your tickets, in your pocket",
    subtitle:
      "Book on the go, keep every QR ticket offline, and get trip reminders by SMS. Coming soon for Android and iOS.",
    downloadOn: "Download on",
    appStore: "App Store",
    getItOn: "Get it on",
    googlePlay: "Google Play",
    cardTitle: "Offline boarding pass",
    cardScan: "Scan at the boarding gate",
    cardSample: "Sample · Goma → Kigali",
  },
  finalCta: {
    title: "Ready when you are — find your next trip, or start selling seats.",
    searchTrips: "Search trips",
    becomeOperator: "Become an operator",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    items: [
      {
        q: "How do I pay for a trip?",
        a: "With Mobile Money — M-Pesa, Airtel Money, MTN MoMo or Orange Money, depending on your country. No cash at the counter and no card needed.",
      },
      {
        q: "Is my seat guaranteed once I pay?",
        a: "Yes. Your seat is held while you check out and confirmed the moment your payment succeeds. If payment isn't completed in time, the hold is released.",
      },
      {
        q: "Can I cancel and get a refund?",
        a: "Yes, according to the operator's cancellation policy. How much you get back depends on how far ahead of departure you cancel — you'll see the amount before you confirm.",
      },
      {
        q: "How do I board?",
        a: "Open your QR e-ticket in the app and show it at the gate. The operator scans it once to check you in — it can't be reused.",
      },
      {
        q: "I run a transport business — how do I join?",
        a: "Create an operator account, upload your documents to get verified, then add your vehicles and publish trips. Revenue is paid to your Mobile Money automatically.",
      },
      {
        q: "Which countries are supported?",
        a: "We're live in the DRC, Rwanda, Uganda and Kenya, and expanding to more of the region.",
      },
    ],
  },
  howPage: {
    title: "How EASYTRIP works",
    subtitle:
      "One platform for two sides of the journey — travellers getting where they need to go, and operators filling their seats.",
    travellersEyebrow: "For travellers",
    travellersTitle: "From search to seat",
    operatorsEyebrow: "For operators",
    operatorsTitle: "From sign-up to payout",
    travellerSteps: [
      { title: "Search your route", desc: "Enter where you're leaving from, where you're going, the date and how many of you." },
      { title: "Compare options", desc: "Sort by price, duration or rating and filter by vehicle type to find the trip that fits." },
      { title: "Choose your seat", desc: "See the live seat map and pick your spot — it's held for you while you pay." },
      { title: "Pay with Mobile Money", desc: "Confirm on your phone with M-Pesa, Airtel, MTN or Orange Money." },
      { title: "Get your QR ticket", desc: "Your e-ticket arrives instantly and works offline." },
      { title: "Board", desc: "Show the QR at the gate — one scan and you're checked in." },
    ],
    operatorSteps: [
      { title: "Create your account", desc: "Sign up as a company or an individual operator." },
      { title: "Get verified", desc: "Upload your identification and documents; our team reviews and approves you." },
      { title: "Add vehicles & seats", desc: "Register your vehicles and lay out their seat maps in minutes." },
      { title: "Publish trips", desc: "Create routes, schedule trips and set your own prices." },
      { title: "Receive bookings", desc: "Track bookings and passenger manifests from your dashboard." },
      { title: "Get paid", desc: "Revenue lands on your Mobile Money automatically after every sale." },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "You keep more. One clear commission.",
    subtitle:
      "No listing fees, no monthly subscription. EASYTRIP takes a small percentage only when you sell a seat — the rest is yours, paid out automatically.",
    splitTitle: "How the split works",
    splitP1:
      "The traveller pays the ticket price you set. When the sale is confirmed, EASYTRIP keeps its commission and the rest is sent to your Mobile Money — instantly and transparently. You always know exactly what you'll receive before you publish a trip.",
    splitP2: "Rates may vary by country and route. No hidden fees, ever.",
    cardTicket: "A $20 ticket",
    cardCommission: "10% commission",
    cardToOperator: "to the operator",
    cardPlatform: "platform commission",
    includedTitle: "What's included",
    included: [
      { title: "No listing fees", desc: "Publish as many trips and vehicles as you like — free." },
      { title: "No subscription", desc: "No monthly charge. You only pay when you make a sale." },
      { title: "Automatic payouts", desc: "Your share lands on your Mobile Money after every confirmed booking." },
      { title: "Dashboard included", desc: "Bookings, revenue, payouts and manifests, at no extra cost." },
    ],
    faqTitle: "Pricing questions",
    faqs: [
      { q: "What does it cost to list my trips?", a: "Nothing. There are no listing fees and no subscription — you can register your vehicles and publish trips for free." },
      { q: "When do you take a commission?", a: "Only when a seat actually sells. The commission is deducted from the ticket price automatically — never billed separately." },
      { q: "How much is the commission?", a: "10% by default. It can be adjusted by country, route or operator as we agree commercial terms with you." },
      { q: "How and when do I get paid?", a: "Automatically to your registered Mobile Money account after each confirmed sale — no bank transfer, no waiting for a manual payout." },
      { q: "What happens with refunds?", a: "If a trip is cancelled, or a passenger cancels within the policy, the refund is handled automatically and the commission is adjusted accordingly." },
    ],
  },
  contactPage: {
    eyebrow: "Contact & operator sign-up",
    title: "Let's get you moving",
    subtitle:
      "Whether you're a transport operator ready to list your trips or a traveller with a question, we'd love to hear from you.",
    emailLabel: "Email",
    emailValue: "hello@easytrip.africa",
    basedLabel: "Based in",
    basedValue: "Goma · Kigali · Nairobi · Kampala",
    responseLabel: "Response time",
    responseValue: "We usually reply within a business day",
  },
  contactForm: {
    iAmA: "I am a",
    company: "Company",
    individual: "Individual",
    companyName: "Company name",
    fullName: "Full name",
    companyPlaceholder: "ABC Transport Ltd",
    namePlaceholder: "Your name",
    country: "Country",
    selectCountry: "Select your country",
    countries: { CD: "DR Congo", RW: "Rwanda", UG: "Uganda", KE: "Kenya" },
    phone: "Phone",
    email: "Email",
    optional: "(optional)",
    emailPlaceholder: "you@example.com",
    message: "Message",
    messagePlaceholder: "Tell us about your vehicles and the routes you run…",
    send: "Send message",
    sentTitle: "Message sent",
    sentBody: "Thanks — our team will get back to you shortly.",
    sendAnother: "Send another message",
  },
  about: article({
    title: "About EASYTRIP",
    intro: "We're building the digital infrastructure for regional mobility in Central and East Africa.",
    body: [
      {
        p: [
          "EASYTRIP connects travellers and transport operators on one platform — so a traveller can search, compare, book and pay for a trip without contacting each company, and an operator can fill seats and get paid automatically.",
        ],
      },
      { h: "Our mission" },
      {
        p: [
          "Make intercity and cross-border travel across the DRC, Rwanda, Uganda and Kenya simple, transparent and trustworthy — starting with scheduled bus, minibus and taxi trips, and growing into a full mobility marketplace.",
        ],
      },
      { h: "Get in touch" },
      { p: ["Questions or partnership ideas? ", { href: "/contact", label: "Contact us" }, "."] },
    ],
  }),
  careers: article({
    title: "Careers",
    intro: "Help us connect a region. We're a small team building for millions of travellers.",
    body: [
      {
        p: [
          "We don't have open roles listed yet, but we're always glad to meet people who care about mobility, payments and great products in Africa.",
        ],
      },
      {
        p: [
          "Introduce yourself at ",
          { href: "/contact", label: "our contact page" },
          " — tell us what you'd love to work on.",
        ],
      },
    ],
  }),
  help: article({
    title: "Help centre",
    intro: "Answers to common questions — and how to reach us if you need more.",
    body: [
      {
        p: [
          "New to EASYTRIP? Start with ",
          { href: "/how-it-works", label: "How it works" },
          " to see the full journey from search to boarding.",
        ],
      },
      { h: "Common questions" },
      {
        p: [
          "Payments, seat holds, refunds and boarding are covered in the FAQ on the ",
          { href: "/how-it-works", label: "How it works" },
          " page.",
        ],
      },
      { h: "Still need help?" },
      {
        p: [
          "Reach our team from the ",
          { href: "/contact", label: "contact page" },
          " — we usually reply within a business day.",
        ],
      },
    ],
  }),
  terms: article({
    title: "Terms of service",
    intro: "Placeholder — pending legal review before launch.",
    body: [
      {
        p: [
          { b: "Note:" },
          " this is placeholder text and not the final terms. The binding Terms of Service will be published here before EASYTRIP goes live.",
        ],
      },
      { h: "Using EASYTRIP" },
      {
        p: [
          "EASYTRIP is a platform that connects travellers with independent transport operators. Trips are operated by those operators; EASYTRIP facilitates search, booking, payment and ticketing.",
        ],
      },
      { h: "Payments & refunds" },
      {
        p: [
          "Payments are processed via Mobile Money. Refunds follow each operator's cancellation policy, shown before you confirm a booking.",
        ],
      },
      { h: "Contact" },
      { p: ["Questions about these terms? ", { href: "/contact", label: "Contact us" }, "."] },
    ],
  }),
  privacy: article({
    title: "Privacy policy",
    intro: "Placeholder — pending legal review before launch.",
    body: [
      {
        p: [
          { b: "Note:" },
          " this is placeholder text and not the final policy. The binding Privacy Policy will be published here before EASYTRIP goes live.",
        ],
      },
      { h: "What we collect" },
      {
        p: [
          "To book a trip we collect the details needed to create your account and ticket — such as your name and phone number — and process your payment through a Mobile Money provider.",
        ],
      },
      { h: "How we use it" },
      {
        p: [
          "Your information is used to provide the service: booking trips, issuing tickets, sending trip notifications, and supporting refunds.",
        ],
      },
      { h: "Contact" },
      { p: ["Questions about your data? ", { href: "/contact", label: "Contact us" }, "."] },
    ],
  }),
  footer: {
    tagline:
      "The regional platform to search, book and pay for transport across Central & East Africa — pay by Mobile Money, board with a QR ticket.",
    columns: { company: "Company", travellers: "Travellers", operatorsLegal: "Operators & Legal" },
    links: {
      about: "About",
      contact: "Contact",
      careers: "Careers",
      howItWorks: "How it works",
      getApp: "Get the app",
      help: "Help centre",
      becomeOperator: "Become an operator",
      pricing: "Pricing",
      terms: "Terms of service",
      privacy: "Privacy policy",
    },
    rights: "© 2026 EASYTRIP. All rights reserved.",
  },
};

// French must mirror the exact shape of `en` (TypeScript enforces this).
const fr: typeof en = {
  nav: {
    howItWorks: "Comment ça marche",
    pricing: "Tarifs",
    forOperators: "Pour les transporteurs",
    login: "Se connecter",
    signup: "S'inscrire",
    logout: "Se déconnecter",
  },
  roles: {
    CUSTOMER: "Voyageur",
    OPERATOR: "Transporteur",
    AGENT: "Agent",
    ADMIN: "Administrateur",
  },
  hero: {
    badge: "Relier l'Afrique de l'Est et centrale",
    title: "Allez partout dans la région — réservé en quelques secondes.",
    subtitle:
      "Comparez bus, minibus et taxis privés à travers la RDC, le Rwanda, l'Ouganda et le Kenya. Payez par Mobile Money et recevez un billet QR instantané.",
    tabBus: "Bus et minibus",
    tabPrivate: "Taxi privé",
    origin: "Origine",
    destination: "Destination",
    date: "Date de voyage",
    passengers: "Passagers",
    originValue: "Goma, RDC",
    destinationValue: "Kigali, Rwanda",
    datePlaceholder: "Ajouter une date",
    passengersValue: "1 passager",
    teaser: "Comparez tous les transporteurs sur votre trajet",
    search: "Rechercher des trajets",
    ticketTitle: "Billet exemple",
    ticketRoute: "Goma → Kigali · Bus VIP",
    preview: "Aperçu",
    passenger: "Passager",
    seat: "Siège",
    seatValue: "14 (fenêtre)",
    klass: "Classe",
    offlinePass: "Billet QR hors ligne",
    scanAtGate: "À scanner à l'embarquement",
    paidMobileMoney: "Payé par Mobile Money",
    inclTaxes: "taxes comprises",
  },
  trust: {
    heading: "Une seule recherche, tous les transporteurs d'Afrique de l'Est et centrale",
    subheading: "Le voyage interurbain transfrontalier, simple et transparent.",
    countries: { CD: "RD Congo", RW: "Rwanda", UG: "Ouganda", KE: "Kenya" },
    highlights: [
      { title: "4 pays", desc: "RDC, Rwanda, Ouganda et Kenya — et ça grandit." },
      { title: "Tous les transporteurs", desc: "Bus, minibus et taxis dans une seule recherche." },
      { title: "Mobile Money", desc: "Payez avec le réseau que vous utilisez déjà." },
      { title: "Billet QR instantané", desc: "Valable à l'embarquement, fonctionne hors ligne." },
    ],
    partnersLabel: "PARTENAIRES DE PAIEMENT MOBILE MONEY",
  },
  how: {
    eyebrow: "Simple et instantané",
    title: "Comment ça marche",
    subtitle: "De la recherche au siège, en quatre étapes simples.",
    steps: [
      {
        title: "Rechercher",
        desc: "Choisissez votre origine, votre destination et la date à travers la RDC, le Rwanda, l'Ouganda et le Kenya.",
        tag: "Recherche multi-villes",
      },
      {
        title: "Comparer et choisir un siège",
        desc: "Triez par prix, durée ou note, consultez la disponibilité des sièges en direct et choisissez le vôtre.",
        tag: "Plan des sièges en direct",
      },
      {
        title: "Payer par Mobile Money",
        desc: "Payez avec M-Pesa, Airtel, MTN ou Orange Money. Votre siège est réservé pendant le paiement.",
        tag: "Siège réservé pendant le paiement",
      },
      {
        title: "Embarquer avec un billet QR",
        desc: "Recevez votre billet instantanément. Présentez le QR à l'embarquement — un scan et vous êtes enregistré.",
        tag: "Accès hors ligne à l'embarquement",
      },
    ],
  },
  features: {
    eyebrow: "Pourquoi EASYTRIP",
    title: "Un moteur de recherche pour arriver à destination",
    subtitle: "Un voyage régional prévisible et transparent — sans le chaos des gares.",
    items: [
      {
        title: "Tous les transporteurs, au même endroit",
        desc: "Comparez toutes les compagnies d'un trajet côte à côte — fini les appels dans tous les sens.",
      },
      {
        title: "Sélection de siège en direct",
        desc: "Voyez les sièges libres et réservez le vôtre dès que vous le choisissez.",
      },
      {
        title: "Billet QR instantané et hors ligne",
        desc: "Votre billet arrive dès le paiement validé et se scanne à l'embarquement, sans connexion.",
      },
      {
        title: "Mobile Money sécurisé",
        desc: "Payez avec le réseau dans votre poche, avec remboursement automatique en cas d'annulation.",
      },
      {
        title: "Des avis fiables",
        desc: "Seuls les voyageurs ayant réellement voyagé peuvent noter la ponctualité, le confort et le service.",
      },
      {
        title: "Prêt pour le transfrontalier",
        desc: "Goma-Kigali, Nairobi-Kampala — un seul compte fonctionne dans toute la région.",
      },
    ],
  },
  operators: {
    eyebrow: "Pour les transporteurs",
    title: "Transformez vos véhicules en une activité qui tourne toute seule",
    subtitle:
      "Que vous ayez un seul Toyota Noah ou une flotte d'autocars, publiez vos trajets, remplissez vos sièges et soyez payé automatiquement.",
    perks: [
      { title: "Inscription en quelques minutes", desc: "Ajoutez vos véhicules et plans de sièges, prêts à la vente." },
      { title: "Publiez des trajets, fixez vos prix", desc: "Planifiez vos voyages et fixez leurs prix à votre façon." },
      {
        title: "Soyez payé automatiquement",
        desc: "Vos revenus arrivent sur votre Mobile Money après chaque vente — sans virement bancaire.",
      },
      { title: "Un seul tableau de bord", desc: "Suivez réservations, versements et listes de passagers en temps réel." },
    ],
    ctaPrimary: "Devenir transporteur",
    ctaSecondary: "Voir comment ça marche",
    dash: {
      title: "Tableau de bord transporteur",
      sample: "Goma ↔ Kigali · exemple",
      preview: "Aperçu",
      seatsSold: "sièges vendus",
      netToday: "net aujourd'hui",
      rating: "note",
      payoutSent: "Versement envoyé",
      payoutDetail: "Réservation BK-000182 · vers M-Pesa",
    },
  },
  operator: {
    brand: "Espace transporteur",
    nav: {
      overview: "Aperçu",
      trips: "Trajets",
      vehicles: "Véhicules",
      bookings: "Réservations",
      payouts: "Versements",
      reviews: "Avis",
      settings: "Paramètres",
    },
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    overview: {
      title: "Aperçu",
      subtitle: "Vos trajets, réservations et versements en un coup d'œil.",
      publishTrip: "Publier un trajet",
      seatsSoldToday: "Sièges vendus aujourd'hui",
      netRevenueToday: "Revenu net aujourd'hui",
      upcomingTrips: "Trajets à venir",
      confirmedBookings: "Réservations confirmées",
      upcomingSeatsTitle: "Sièges sur les trajets à venir",
      seatsFilled: "occupés",
      seatsLabel: "sièges",
      payoutsTitle: "Versements",
      payoutsPaid: "Versés",
      payoutsPending: "En attente",
      totalsTitle: "Depuis le début (confirmés)",
      totalsGross: "Ventes brutes",
      totalsNet: "Vos revenus",
      totalsCommission: "Commission plateforme",
      totalsCancellations: "Annulations",
      loadError: "Impossible de charger votre tableau de bord.",
      retry: "Réessayer",
      setupTitle: "Terminez la configuration de votre profil transporteur",
      setupText:
        "Ajoutez les informations de votre entreprise et votre compte de versement pour commencer à vendre des trajets.",
      setupCta: "Aller aux paramètres",
    },
    settings: {
      title: "Paramètres",
      statusTitle: "Statut du compte",
      statusDraft: "Brouillon",
      statusPending: "En cours de vérification",
      statusApproved: "Approuvé",
      statusRejected: "Modifications requises",
      statusDraftHint:
        "Complétez votre profil et ajoutez un compte de versement, puis soumettez pour vérification.",
      statusPendingHint: "Votre compte est en cours de vérification — nous vous contacterons bientôt.",
      statusApprovedHint: "Vous êtes approuvé. Vous pouvez publier et vendre des trajets.",
      rejectionLabel: "Note du vérificateur",
      submitForReview: "Soumettre pour vérification",
      submitting: "Envoi…",
      profileTitle: "Profil transporteur",
      createProfileTitle: "Créez votre profil transporteur",
      createProfileSubtitle: "Parlez-nous de votre entreprise de transport pour commencer.",
      operatorType: "Type de transporteur",
      typeCompany: "Entreprise",
      typeIndividual: "Particulier",
      legalName: "Raison sociale",
      legalNameHint: "Le nom enregistré de votre entreprise, ou votre nom complet.",
      displayName: "Nom affiché",
      displayNameHint: "Affiché aux voyageurs lors de la réservation.",
      country: "Pays",
      selectCountry: "Sélectionnez un pays",
      address: "Adresse",
      contactEmail: "E-mail de contact",
      contactPhone: "Téléphone de contact",
      optional: "(facultatif)",
      keepPhoneHint: "Laissez vide pour conserver le numéro actuel.",
      createProfile: "Créer le profil",
      saveProfile: "Enregistrer les modifications",
      saving: "Enregistrement…",
      payoutTitle: "Comptes de versement",
      payoutSubtitle: "Où vos revenus sont envoyés après chaque vente confirmée.",
      payoutEmpty: "Aucun compte de versement pour le moment. Ajoutez-en un ci-dessous.",
      provider: "Fournisseur",
      selectProvider: "Sélectionnez un fournisseur",
      mobileMoneyNumber: "Numéro Mobile Money",
      accountName: "Nom du compte",
      currency: "Devise",
      selectCurrency: "Sélectionnez une devise",
      makeDefault: "Définir par défaut",
      defaultBadge: "Par défaut",
      verifiedBadge: "Vérifié",
      addPayout: "Ajouter un compte de versement",
      adding: "Ajout…",
      loadError: "Impossible de charger vos paramètres.",
      retry: "Réessayer",
    },
    soonTitle: "Bientôt disponible",
    soonText: "Nous construisons cette section — elle apparaîtra ici prochainement.",
  },
  coverage: {
    eyebrow: "Couverture",
    title: "Un réseau en pleine croissance dans la région",
    subtitle: "Nous démarrons en Afrique centrale et de l'Est et nous étendons, ville par ville.",
    mapAria: "Réseau de trajets reliant Kinshasa, Bukavu, Goma, Kigali, Kampala et Nairobi",
    countries: { CD: "RD Congo", RW: "Rwanda", UG: "Ouganda", KE: "Kenya" },
  },
  app: {
    eyebrow: "Toujours avec vous",
    title: "Vos billets, dans votre poche",
    subtitle:
      "Réservez en déplacement, gardez chaque billet QR hors ligne et recevez des rappels de trajet par SMS. Bientôt disponible pour Android et iOS.",
    downloadOn: "Télécharger sur",
    appStore: "App Store",
    getItOn: "Disponible sur",
    googlePlay: "Google Play",
    cardTitle: "Carte d'embarquement hors ligne",
    cardScan: "À scanner à l'embarquement",
    cardSample: "Exemple · Goma → Kigali",
  },
  finalCta: {
    title: "Dès que vous êtes prêt — trouvez votre prochain trajet, ou commencez à vendre des sièges.",
    searchTrips: "Rechercher des trajets",
    becomeOperator: "Devenir transporteur",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Vos questions, nos réponses",
    items: [
      {
        q: "Comment payer un trajet ?",
        a: "Par Mobile Money — M-Pesa, Airtel Money, MTN MoMo ou Orange Money, selon votre pays. Pas d'espèces au guichet, pas de carte nécessaire.",
      },
      {
        q: "Mon siège est-il garanti une fois payé ?",
        a: "Oui. Votre siège est réservé pendant le paiement et confirmé dès que celui-ci aboutit. Si le paiement n'est pas finalisé à temps, la réservation est libérée.",
      },
      {
        q: "Puis-je annuler et être remboursé ?",
        a: "Oui, selon la politique d'annulation du transporteur. Le montant remboursé dépend du délai avant le départ — vous le voyez avant de confirmer.",
      },
      {
        q: "Comment embarquer ?",
        a: "Ouvrez votre billet QR dans l'application et présentez-le à l'embarquement. Le transporteur le scanne une fois pour vous enregistrer — il ne peut pas être réutilisé.",
      },
      {
        q: "Je gère une entreprise de transport — comment m'inscrire ?",
        a: "Créez un compte transporteur, téléchargez vos documents pour être vérifié, puis ajoutez vos véhicules et publiez des trajets. Les revenus sont versés automatiquement sur votre Mobile Money.",
      },
      {
        q: "Quels pays sont couverts ?",
        a: "Nous sommes présents en RDC, au Rwanda, en Ouganda et au Kenya, et nous nous étendons à d'autres pays de la région.",
      },
    ],
  },
  howPage: {
    title: "Comment fonctionne EASYTRIP",
    subtitle:
      "Une seule plateforme pour les deux côtés du voyage — les voyageurs qui arrivent à destination, et les transporteurs qui remplissent leurs sièges.",
    travellersEyebrow: "Pour les voyageurs",
    travellersTitle: "De la recherche au siège",
    operatorsEyebrow: "Pour les transporteurs",
    operatorsTitle: "De l'inscription au versement",
    travellerSteps: [
      { title: "Recherchez votre trajet", desc: "Indiquez votre point de départ, votre destination, la date et le nombre de voyageurs." },
      { title: "Comparez les options", desc: "Triez par prix, durée ou note et filtrez par type de véhicule pour trouver le trajet qui vous convient." },
      { title: "Choisissez votre siège", desc: "Consultez le plan des sièges en direct et choisissez le vôtre — il est réservé pendant le paiement." },
      { title: "Payez par Mobile Money", desc: "Confirmez sur votre téléphone avec M-Pesa, Airtel, MTN ou Orange Money." },
      { title: "Recevez votre billet QR", desc: "Votre billet arrive instantanément et fonctionne hors ligne." },
      { title: "Embarquez", desc: "Présentez le QR à l'embarquement — un scan et vous êtes enregistré." },
    ],
    operatorSteps: [
      { title: "Créez votre compte", desc: "Inscrivez-vous en tant qu'entreprise ou transporteur individuel." },
      { title: "Faites-vous vérifier", desc: "Téléchargez votre pièce d'identité et vos documents ; notre équipe les examine et vous approuve." },
      { title: "Ajoutez véhicules et sièges", desc: "Enregistrez vos véhicules et créez leurs plans de sièges en quelques minutes." },
      { title: "Publiez des trajets", desc: "Créez des itinéraires, planifiez des trajets et fixez vos propres prix." },
      { title: "Recevez des réservations", desc: "Suivez les réservations et les listes de passagers depuis votre tableau de bord." },
      { title: "Soyez payé", desc: "Les revenus arrivent automatiquement sur votre Mobile Money après chaque vente." },
    ],
  },
  pricing: {
    eyebrow: "Tarifs",
    title: "Vous gardez plus. Une seule commission claire.",
    subtitle:
      "Aucuns frais de publication, aucun abonnement mensuel. EASYTRIP prélève un petit pourcentage uniquement lorsque vous vendez un siège — le reste vous revient, versé automatiquement.",
    splitTitle: "Comment se fait le partage",
    splitP1:
      "Le voyageur paie le prix du billet que vous fixez. Une fois la vente confirmée, EASYTRIP conserve sa commission et le reste est envoyé sur votre Mobile Money — instantanément et en toute transparence. Vous savez toujours exactement ce que vous recevrez avant de publier un trajet.",
    splitP2: "Les taux peuvent varier selon le pays et le trajet. Aucun frais caché, jamais.",
    cardTicket: "Un billet de 20 $",
    cardCommission: "10 % de commission",
    cardToOperator: "au transporteur",
    cardPlatform: "commission plateforme",
    includedTitle: "Ce qui est inclus",
    included: [
      { title: "Aucuns frais de publication", desc: "Publiez autant de trajets et de véhicules que vous voulez — gratuitement." },
      { title: "Aucun abonnement", desc: "Aucun frais mensuel. Vous ne payez que lorsque vous réalisez une vente." },
      { title: "Versements automatiques", desc: "Votre part arrive sur votre Mobile Money après chaque réservation confirmée." },
      { title: "Tableau de bord inclus", desc: "Réservations, revenus, versements et listes de passagers, sans frais supplémentaires." },
    ],
    faqTitle: "Questions sur les tarifs",
    faqs: [
      { q: "Combien coûte la publication de mes trajets ?", a: "Rien. Aucuns frais de publication et aucun abonnement — vous pouvez enregistrer vos véhicules et publier des trajets gratuitement." },
      { q: "Quand prenez-vous une commission ?", a: "Uniquement lorsqu'un siège est réellement vendu. La commission est déduite automatiquement du prix du billet — jamais facturée séparément." },
      { q: "Quel est le montant de la commission ?", a: "10 % par défaut. Elle peut être ajustée selon le pays, le trajet ou le transporteur, selon les conditions commerciales convenues avec vous." },
      { q: "Comment et quand suis-je payé ?", a: "Automatiquement sur votre compte Mobile Money enregistré après chaque vente confirmée — sans virement bancaire ni attente d'un versement manuel." },
      { q: "Que se passe-t-il en cas de remboursement ?", a: "Si un trajet est annulé, ou si un passager annule dans les délais de la politique, le remboursement est traité automatiquement et la commission est ajustée en conséquence." },
    ],
  },
  contactPage: {
    eyebrow: "Contact & inscription transporteur",
    title: "Mettons-vous en route",
    subtitle:
      "Que vous soyez un transporteur prêt à publier vos trajets ou un voyageur avec une question, nous serions ravis de vous lire.",
    emailLabel: "E-mail",
    emailValue: "hello@easytrip.africa",
    basedLabel: "Basés à",
    basedValue: "Goma · Kigali · Nairobi · Kampala",
    responseLabel: "Délai de réponse",
    responseValue: "Nous répondons généralement sous un jour ouvrable",
  },
  contactForm: {
    iAmA: "Je suis",
    company: "Une entreprise",
    individual: "Un particulier",
    companyName: "Nom de l'entreprise",
    fullName: "Nom complet",
    companyPlaceholder: "ABC Transport SARL",
    namePlaceholder: "Votre nom",
    country: "Pays",
    selectCountry: "Sélectionnez votre pays",
    countries: { CD: "RD Congo", RW: "Rwanda", UG: "Ouganda", KE: "Kenya" },
    phone: "Téléphone",
    email: "E-mail",
    optional: "(facultatif)",
    emailPlaceholder: "vous@exemple.com",
    message: "Message",
    messagePlaceholder: "Parlez-nous de vos véhicules et des trajets que vous exploitez…",
    send: "Envoyer le message",
    sentTitle: "Message envoyé",
    sentBody: "Merci — notre équipe vous répondra très bientôt.",
    sendAnother: "Envoyer un autre message",
  },
  about: article({
    title: "À propos d'EASYTRIP",
    intro: "Nous bâtissons l'infrastructure numérique de la mobilité régionale en Afrique centrale et de l'Est.",
    body: [
      {
        p: [
          "EASYTRIP relie voyageurs et transporteurs sur une seule plateforme — un voyageur peut rechercher, comparer, réserver et payer un trajet sans contacter chaque compagnie, et un transporteur peut remplir ses sièges et être payé automatiquement.",
        ],
      },
      { h: "Notre mission" },
      {
        p: [
          "Rendre les voyages interurbains et transfrontaliers en RDC, au Rwanda, en Ouganda et au Kenya simples, transparents et fiables — en commençant par les trajets programmés en bus, minibus et taxi, et en évoluant vers une véritable place de marché de la mobilité.",
        ],
      },
      { h: "Nous contacter" },
      { p: ["Des questions ou des idées de partenariat ? ", { href: "/contact", label: "Contactez-nous" }, "."] },
    ],
  }),
  careers: article({
    title: "Carrières",
    intro: "Aidez-nous à relier une région. Nous sommes une petite équipe qui bâtit pour des millions de voyageurs.",
    body: [
      {
        p: [
          "Nous n'avons pas encore de postes ouverts, mais nous sommes toujours ravis de rencontrer des personnes passionnées par la mobilité, les paiements et les bons produits en Afrique.",
        ],
      },
      {
        p: [
          "Présentez-vous sur ",
          { href: "/contact", label: "notre page de contact" },
          " — dites-nous ce sur quoi vous aimeriez travailler.",
        ],
      },
    ],
  }),
  help: article({
    title: "Centre d'aide",
    intro: "Des réponses aux questions fréquentes — et comment nous joindre si besoin.",
    body: [
      {
        p: [
          "Nouveau sur EASYTRIP ? Commencez par ",
          { href: "/how-it-works", label: "Comment ça marche" },
          " pour découvrir tout le parcours, de la recherche à l'embarquement.",
        ],
      },
      { h: "Questions fréquentes" },
      {
        p: [
          "Les paiements, la réservation des sièges, les remboursements et l'embarquement sont traités dans la FAQ de la page ",
          { href: "/how-it-works", label: "Comment ça marche" },
          ".",
        ],
      },
      { h: "Besoin d'aide supplémentaire ?" },
      {
        p: [
          "Contactez notre équipe depuis la ",
          { href: "/contact", label: "page de contact" },
          " — nous répondons généralement sous un jour ouvrable.",
        ],
      },
    ],
  }),
  terms: article({
    title: "Conditions d'utilisation",
    intro: "Provisoire — en attente de révision juridique avant le lancement.",
    body: [
      {
        p: [
          { b: "Note :" },
          " ce texte est provisoire et ne constitue pas les conditions définitives. Les Conditions d'utilisation contraignantes seront publiées ici avant le lancement d'EASYTRIP.",
        ],
      },
      { h: "Utiliser EASYTRIP" },
      {
        p: [
          "EASYTRIP est une plateforme qui relie les voyageurs à des transporteurs indépendants. Les trajets sont exploités par ces transporteurs ; EASYTRIP facilite la recherche, la réservation, le paiement et la billetterie.",
        ],
      },
      { h: "Paiements & remboursements" },
      {
        p: [
          "Les paiements sont traités via Mobile Money. Les remboursements suivent la politique d'annulation de chaque transporteur, affichée avant la confirmation d'une réservation.",
        ],
      },
      { h: "Contact" },
      { p: ["Des questions sur ces conditions ? ", { href: "/contact", label: "Contactez-nous" }, "."] },
    ],
  }),
  privacy: article({
    title: "Politique de confidentialité",
    intro: "Provisoire — en attente de révision juridique avant le lancement.",
    body: [
      {
        p: [
          { b: "Note :" },
          " ce texte est provisoire et ne constitue pas la politique définitive. La Politique de confidentialité contraignante sera publiée ici avant le lancement d'EASYTRIP.",
        ],
      },
      { h: "Ce que nous collectons" },
      {
        p: [
          "Pour réserver un trajet, nous collectons les informations nécessaires à la création de votre compte et de votre billet — comme votre nom et votre numéro de téléphone — et traitons votre paiement via un fournisseur Mobile Money.",
        ],
      },
      { h: "Comment nous l'utilisons" },
      {
        p: [
          "Vos informations servent à fournir le service : réserver des trajets, émettre des billets, envoyer des notifications de voyage et gérer les remboursements.",
        ],
      },
      { h: "Contact" },
      { p: ["Des questions sur vos données ? ", { href: "/contact", label: "Contactez-nous" }, "."] },
    ],
  }),
  footer: {
    tagline:
      "La plateforme régionale pour rechercher, réserver et payer le transport en Afrique centrale et de l'Est — payez par Mobile Money, embarquez avec un billet QR.",
    columns: { company: "Entreprise", travellers: "Voyageurs", operatorsLegal: "Transporteurs & mentions légales" },
    links: {
      about: "À propos",
      contact: "Contact",
      careers: "Carrières",
      howItWorks: "Comment ça marche",
      getApp: "Obtenir l'application",
      help: "Centre d'aide",
      becomeOperator: "Devenir transporteur",
      pricing: "Tarifs",
      terms: "Conditions d'utilisation",
      privacy: "Politique de confidentialité",
    },
    rights: "© 2026 EASYTRIP. Tous droits réservés.",
  },
};

export type Locale = "en" | "fr";
export type Dictionary = typeof en;

export const dictionaries: Record<Locale, Dictionary> = { en, fr };