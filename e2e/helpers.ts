import { expect, type Page } from "@playwright/test";

export const PASSWORD = "Demo-Passw0rd!";
/** Local part of the demo numbers (the phone field defaults to +243). */
export const DEMO = {
  admin: "900000001",
  operator: "900000002",
  agent: "900000003",
  customer: "900000004",
} as const;

const API_URL = process.env.E2E_API_URL ?? "http://localhost:8000/api/v1";
const HOME: Record<keyof typeof DEMO, string> = {
  admin: "/admin/dashboard/",
  operator: "/operator/dashboard/",
  agent: "/agent/check-in/",
  customer: "/",
};
const tokenCache = new Map<string, { access: string; refresh: string }>();

/**
 * Sign in as a demo role. Tokens are fetched from the API once per role per
 * run and put in localStorage, so the suite stays under the login rate limit
 * (10/min). `loginViaForm` exercises the real login page.
 */
export async function login(page: Page, who: keyof typeof DEMO) {
  let tokens = tokenCache.get(who);
  if (!tokens) {
    const res = await fetch(`${API_URL}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone_number: `+243${DEMO[who]}`, password: PASSWORD }),
    });
    expect(res.status, `login as ${who}`).toBe(200);
    tokens = (await res.json()) as { access: string; refresh: string };
    tokenCache.set(who, tokens);
  }
  await page.addInitScript(([access, refresh]) => {
    window.localStorage.setItem("easytrip.access", access);
    window.localStorage.setItem("easytrip.refresh", refresh);
  }, [tokens.access, tokens.refresh]);
  await page.goto(HOME[who]);
}

export async function loginViaForm(page: Page, who: keyof typeof DEMO) {
  await page.goto("/login/");
  await page.fill("#phone", DEMO[who]);
  await page.fill("#password", PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
}

/** Fails the test on uncaught page errors or 5xx API responses. */
export function watchForErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => {
    if (r.url().includes("/api/v1/") && r.status() >= 500) errors.push(`${r.status()} ${r.url()}`);
  });
  return () => expect(errors, errors.join("\n")).toEqual([]);
}
