const CONSOLE_URL = process.env.CHITI_CONSOLE_URL || process.env.NEXT_PUBLIC_CHITI_CONSOLE_URL;
const API_KEY = process.env.CHITI_API_KEY;

export const PROJECT_SLUG =
  process.env.NEXT_PUBLIC_CHITI_PROJECT_SLUG || "forest-haven-retreat";

export function isConsoleConfigured() {
  return Boolean(CONSOLE_URL && API_KEY);
}

export async function chitiFetch(path: string, init?: RequestInit) {
  if (!CONSOLE_URL || !API_KEY) {
    throw new Error("Chiti Console is not configured");
  }

  const response = await fetch(`${CONSOLE_URL.replace(/\/$/, "")}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      "x-api-key": API_KEY,
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    return Response.json(data, { status: response.status });
  }
  return Response.json(data, { status: response.status });
}
