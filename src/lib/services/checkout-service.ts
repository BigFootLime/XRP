import "server-only";

import { getStripeServer } from "@/lib/api/stripe-server";
import { checkoutRequestSchema, type CheckoutRequest } from "@/lib/schemas/checkout";
import { buildOrderDraft } from "@/lib/services/order-service";
import { absoluteUrl } from "@/lib/utils/metadata";

export async function createCheckoutSession(input: CheckoutRequest) {
  const payload = checkoutRequestSchema.parse(input);
  const order = await buildOrderDraft(payload);
  const stripe = getStripeServer();

  if (!stripe) {
    return {
      mode: "mock" as const,
      redirectUrl: absoluteUrl(`/merci?order=${order.reference}&mode=mock`),
      order
    };
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    billing_address_collection: "required",
    customer_email: order.customer.email,
    success_url: absoluteUrl(`/merci?order=${order.reference}&session_id={CHECKOUT_SESSION_ID}`),
    cancel_url: absoluteUrl("/checkout?status=cancelled"),
    shipping_address_collection: {
      allowed_countries: ["FR", "BE", "DE", "LU", "CH"]
    },
    metadata: {
      orderReference: order.reference,
      source: "xrp-croix-rousse-precision"
    },
    line_items: [
      ...order.lines.map((line) => ({
        quantity: line.quantity,
        price_data: {
          currency: "eur",
          unit_amount: Math.round(line.unitPrice * 100),
          product_data: {
            name: line.name,
            description: `${line.finishLabel}${line.engravingValue ? ` • Gravure ${line.engravingValue}` : ""}`
          }
        }
      })),
      ...(order.totals.shipping > 0
        ? [
            {
              quantity: 1,
              price_data: {
                currency: "eur",
                unit_amount: Math.round(order.totals.shipping * 100),
                product_data: {
                  name: "Livraison premium",
                  description: "Préparation atelier, emballage soigné et suivi d'expédition"
                }
              }
            }
          ]
        : [])
    ]
  });

  return {
    mode: "stripe" as const,
    sessionId: session.id,
    redirectUrl: session.url ?? absoluteUrl(`/merci?order=${order.reference}`),
    order: {
      ...order,
      paymentMode: "stripe" as const
    }
  };
}
