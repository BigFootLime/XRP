import { NextResponse } from "next/server";

import { buildOrderDraft } from "@/lib/services/order-service";
import { mapOrderToErpPayload } from "@/lib/services/erp-adapter";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const order = await buildOrderDraft(payload);

    return NextResponse.json({
      orderReference: order.reference,
      erpPayload: mapOrderToErpPayload(order)
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Unable to prepare ERP payload"
      },
      { status: 400 }
    );
  }
}
