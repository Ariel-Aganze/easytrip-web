// Domain types for the auth feature — mirror the Django API contract.

export type Role = "CUSTOMER" | "OPERATOR" | "AGENT" | "ADMIN";

/** Roles a member of the public may self-select at sign-up. */
export type PublicRole = Extract<Role, "CUSTOMER" | "OPERATOR">;

export interface User {
  id: number;
  phone_number: string;
  email: string | null;
  full_name: string;
  role: Role;
  phone_verified: boolean;
  date_joined: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginInput {
  phone_number: string;
  password: string;
}

export interface RegisterInput {
  phone_number: string;
  full_name: string;
  email?: string;
  password: string;
  role?: PublicRole;
}

/** Response body of POST /auth/login/ */
export interface LoginResponse extends AuthTokens {
  user: User;
}