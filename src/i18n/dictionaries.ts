const en = {
  nav: {
    howItWorks: "How it works",
    pricing: "Pricing",
    forOperators: "For operators",
    login: "Log in",
    signup: "Sign up",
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