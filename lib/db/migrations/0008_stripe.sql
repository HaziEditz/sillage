ALTER TABLE fragrance_orders
  ADD COLUMN IF NOT EXISTS stripe_checkout_session_id text,
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id text,
  ADD COLUMN IF NOT EXISTS tax_minor integer NOT NULL DEFAULT 0;

CREATE UNIQUE INDEX IF NOT EXISTS fragrance_orders_stripe_session_idx
  ON fragrance_orders (stripe_checkout_session_id);
