import "server-only";

import type { CheckoutRequest } from "@/lib/schemas/checkout";
import { getProductById } from "@/lib/services/catalog-service";
import { buildCartLine, calculateCartTotals, validateEngravingInput } from "@/lib/services/pricing";
import type { Order } from "@/lib/types";

function buildOrderReference() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  const stamp = `${now.getHours()}${now.getMinutes()}`.padStart(4, "0");

  return `XRP-${year}${month}${day}-${stamp}`;
}

export async function buildOrderDraft(payload: CheckoutRequest): Promise<Order> {
  const lines = await Promise.all(
    payload.lines.map(async (line) => {
      const product = await getProductById(line.productId);

      if (!product) {
        throw new Error(`Unknown product ${line.productId}`);
      }

      const engravingCheck = validateEngravingInput(line.engravingType, line.engravingValue);

      if (!engravingCheck.valid) {
        throw new Error(engravingCheck.message);
      }

      return buildCartLine(product, line, line.quantity);
    })
  );

  return {
    id: globalThis.crypto.randomUUID(),
    reference: buildOrderReference(),
    customer: payload.customer,
    lines,
    totals: calculateCartTotals(lines),
    status: "payment_pending",
    paymentMode: "mock",
    createdAt: new Date().toISOString()
  };
}
