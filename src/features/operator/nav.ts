export type OperatorNavKey =
  | "overview"
  | "trips"
  | "vehicles"
  | "agents"
  | "bookings"
  | "payouts"
  | "reviews"
  | "settings";

export const operatorNav: { key: OperatorNavKey; href: string; icon: string }[] = [
  { key: "overview", href: "/operator/dashboard", icon: "dashboard" },
  { key: "trips", href: "/operator/trips", icon: "route" },
  { key: "vehicles", href: "/operator/vehicles", icon: "airport_shuttle" },
  { key: "agents", href: "/operator/agents", icon: "badge" },
  { key: "bookings", href: "/operator/bookings", icon: "confirmation_number" },
  { key: "payouts", href: "/operator/payouts", icon: "payments" },
  { key: "reviews", href: "/operator/reviews", icon: "star" },
  { key: "settings", href: "/operator/settings", icon: "settings" },
];