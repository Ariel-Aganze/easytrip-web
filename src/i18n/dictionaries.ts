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