// Where to send a user right after they authenticate, based on their role.
import type { Role } from "@/features/auth/types";

export function homePathForRole(role: Role): string {
  switch (role) {
    case "OPERATOR":
      return "/operator/dashboard";
    case "ADMIN":
      return "/admin/dashboard";
    case "AGENT":
      return "/agent/check-in";
    // Travellers (customers) go to the home page.
    default:
      return "/";
  }
}