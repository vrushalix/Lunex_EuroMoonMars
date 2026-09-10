import { randomBytes } from "node:crypto";

export type Subscriber = {
  id: string;
  email: string;
  status: "pending" | "confirmed" | "unsubscribed";
  confirm_token: string;
};

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Newsletter storage is not configured.");
  }

  return { url: url.replace(/\/$/, ""), key };
}

async function supabaseRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const { url, key } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Newsletter storage request failed with ${response.status}.`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function createConfirmationToken() {
  return randomBytes(32).toString("hex");
}

export async function findSubscriber(email: string) {
  const rows = await supabaseRequest<Subscriber[]>(
    `subscribers?email=eq.${encodeURIComponent(email)}&select=id,email,status,confirm_token&limit=1`,
  );
  return rows[0];
}

export async function savePendingSubscriber(email: string, confirmToken: string) {
  const existing = await findSubscriber(email);

  if (existing?.status === "confirmed") {
    return existing;
  }

  if (existing) {
    const rows = await supabaseRequest<Subscriber[]>(
      `subscribers?id=eq.${encodeURIComponent(existing.id)}&select=id,email,status,confirm_token`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status: "pending", confirm_token: confirmToken }),
      },
    );
    return rows[0];
  }

  const rows = await supabaseRequest<Subscriber[]>("subscribers", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      email,
      status: "pending",
      confirm_token: confirmToken,
    }),
  });
  return rows[0];
}

export async function confirmSubscriber(token: string) {
  const rows = await supabaseRequest<Subscriber[]>(
    `subscribers?confirm_token=eq.${encodeURIComponent(token)}&select=id,email,status&limit=1`,
  );
  const subscriber = rows[0];

  if (!subscriber) {
    return false;
  }

  await supabaseRequest(`subscribers?id=eq.${encodeURIComponent(subscriber.id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status: "confirmed", confirmed_at: new Date().toISOString() }),
  });
  return true;
}

export async function unsubscribeSubscriber(token: string) {
  const rows = await supabaseRequest<Subscriber[]>(
    `subscribers?confirm_token=eq.${encodeURIComponent(token)}&select=id&limit=1`,
  );
  const subscriber = rows[0];

  if (!subscriber) {
    return false;
  }

  await supabaseRequest(`subscribers?id=eq.${encodeURIComponent(subscriber.id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status: "unsubscribed" }),
  });
  return true;
}

export async function getConfirmedSubscribers() {
  return supabaseRequest<Subscriber[]>(
    "subscribers?status=eq.confirmed&select=id,email,confirm_token",
  );
}

export async function sendEmail(payload: { to: string; subject: string; html: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.NEWSLETTER_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new Error("Newsletter delivery is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, ...payload }),
  });

  if (!response.ok) {
    throw new Error(`Newsletter delivery failed with ${response.status}.`);
  }
}
