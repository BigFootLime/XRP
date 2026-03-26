import { NextResponse } from "next/server";

import { env } from "@/lib/env";
import { getStripeServer } from "@/lib/api/stripe-server";

export async function POST(request: Request) {
  const stripe = getStripeServer();
  const signature = request.headers.get("stripe-signature");

  if (!stripe || !env.STRIPE_WEBHOOK_SECRET || !signature) {
    return NextResponse.json(
      {
        received: false,
        message: "Stripe webhook is not configured for this environment."
      },
      { status: 503 }
    );
  }

  try {
    const payload = await request.text();
    const event = stripe.webhooks.constructEvent(payload, signature, env.STRIPE_WEBHOOK_SECRET);

    if (event.type === "checkout.session.completed") {
      return NextResponse.json({ received: true, status: "payment_confirmed" });
    }

    return NextResponse.json({ received: true, status: event.type });
  } catch (error) {
    return NextResponse.json(
      {
        received: false,
        message: error instanceof Error ? error.message : "Invalid webhook payload"
      },
      { status: 400 }
    );
  }
}
