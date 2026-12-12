import { createHmac, timingSafeEqual } from "node:crypto";

export type StripeMode = "live" | "test";

export type StripeCheckoutSession = {
  id: string;
  url: string | null;
  status: string | null;
  payment_status: string | null;
  amount_total: number | null;
  currency: string | null;
  client_reference_id: string | null;
  payment_intent: string | { id: string } | null;
  metadata?: { orderId?: string; orderNumber?: string };
  total_details?: { amount_tax?: number | null };
};

export function stripeSecretKey() {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set.");
  return key;
}

export function stripeKeyMode(key = stripeSecretKey()): StripeMode {
  if (key.startsWith("sk_live_") || key.startsWith("rk_live_")) return "live";
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) return "test";
  throw new Error("STRIPE_SECRET_KEY must be a Stripe secret or restricted key.");
}

function appendForm(params: URLSearchParams, value: unknown, prefix: string) {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => appendForm(params, item, `${prefix}[${index}]`));
    return;
  }
  if (typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      appendForm(params, nested, prefix ? `${prefix}[${key}]` : key);
    }
    return;
  }
  params.append(prefix, String(value));
}

async function stripeRequest<T>(
  method: "GET" | "POST",
  path: string,
  body?: Record<string, unknown>,
  idempotencyKey?: string,
): Promise<T> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${stripeSecretKey()}`,
  };
  let payload: string | undefined;
  if (body) {
    const params = new URLSearchParams();
    appendForm(params, body, "");
    payload = params.toString();
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  const response = await fetch(`https://api.stripe.com${path}`, {
    method,
    headers,
    body: payload,
    signal: AbortSignal.timeout(20_000),
  });
  const parsed = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) {
    throw new Error(parsed.error?.message || `Stripe request failed (${response.status}).`);
  }
  return parsed;
}

export function createStripeCoupon(body: Record<string, unknown>, idempotencyKey: string) {
  return stripeRequest<{ id: string }>("POST", "/v1/coupons", body, idempotencyKey);
}

export function createStripeCheckoutSession(
  body: Record<string, unknown>,
  idempotencyKey: string,
) {
  return stripeRequest<StripeCheckoutSession>("POST", "/v1/checkout/sessions", body, idempotencyKey);
}

export function retrieveStripeCheckoutSession(sessionId: string) {
  return stripeRequest<StripeCheckoutSession>("GET", `/v1/checkout/sessions/${encodeURIComponent(sessionId)}`);
}

export type StripeEvent = {
  id: string;
  type: string;
  data: { object: StripeCheckoutSession };
};

export function verifyStripeWebhook(rawBody: Buffer, header: string | undefined): StripeEvent {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not set.");
  if (!header) throw new Error("Missing Stripe signature.");
  const fields = header.split(",");
  const timestamp = fields.find((part) => part.startsWith("t="))?.slice(2);
  const signatures = fields.filter((part) => part.startsWith("v1=")).map((part) => part.slice(3));
  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!timestamp || !Number.isFinite(age) || age > 300) {
    throw new Error("Stripe signature timestamp is outside the tolerance.");
  }
  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.`)
    .update(rawBody)
    .digest("hex");
  const expectedBuffer = Buffer.from(expected);
  const valid = signatures.some((signature) => {
    const supplied = Buffer.from(signature);
    return supplied.length === expectedBuffer.length && timingSafeEqual(supplied, expectedBuffer);
  });
  if (!valid) throw new Error("Stripe signature did not match.");
  return JSON.parse(rawBody.toString("utf8")) as StripeEvent;
}
