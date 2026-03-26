import { z } from "zod";

export const checkoutLineSchema = z.object({
  productId: z.string().min(1),
  variantColor: z.enum(["silver", "black", "gold"]),
  engravingType: z.enum(["text", "emoji"]).nullable(),
  engravingValue: z.string().trim().max(12).nullable(),
  quantity: z.number().int().min(1).max(10)
});

export const customerSchema = z.object({
  firstName: z.string().trim().min(2, "Ajoutez un prénom."),
  lastName: z.string().trim().min(2, "Ajoutez un nom."),
  email: z.string().trim().email("Ajoutez un email valide."),
  company: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  addressLine1: z.string().trim().min(4, "Ajoutez une adresse."),
  addressLine2: z.string().trim().optional(),
  postalCode: z.string().trim().min(3, "Ajoutez un code postal."),
  city: z.string().trim().min(2, "Ajoutez une ville."),
  country: z.string().trim().min(2, "Ajoutez un pays.")
});

export const checkoutRequestSchema = z.object({
  customer: customerSchema,
  lines: z.array(checkoutLineSchema).min(1)
});

export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;
export type CheckoutCustomerInput = z.infer<typeof customerSchema>;
