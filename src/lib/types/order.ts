import type { CartLine, CartTotals } from "@/lib/types/cart";
import type { Customer } from "@/lib/types/customer";

export type OrderStatus =
  | "draft"
  | "payment_pending"
  | "paid"
  | "processing"
  | "sent_to_erp"
  | "fulfilled";

export interface Order {
  id: string;
  reference: string;
  customer: Customer;
  lines: CartLine[];
  totals: CartTotals;
  status: OrderStatus;
  paymentMode: "mock" | "stripe";
  createdAt: string;
}
