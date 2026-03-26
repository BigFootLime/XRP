import { NextResponse } from "next/server";

import { createCheckoutSession } from "@/lib/services/checkout-service";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = await createCheckoutSession(payload);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Unable to prepare checkout session"
      },
      { status: 400 }
    );
  }
}
