import { z } from "zod";

function normalizeOptional(value: string | undefined) {
  return value && value.trim().length > 0 ? value : undefined;
}

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().catch("http://localhost:3000"),
  COMMERCE_DATA_SOURCE: z.enum(["mock", "erp"]).catch("mock"),
  STRIPE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  ERP_API_URL: z.string().url().optional(),
  ERP_API_KEY: z.string().optional()
});

export const env = envSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  COMMERCE_DATA_SOURCE: process.env.COMMERCE_DATA_SOURCE,
  STRIPE_SECRET_KEY: normalizeOptional(process.env.STRIPE_SECRET_KEY),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: normalizeOptional(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
  STRIPE_WEBHOOK_SECRET: normalizeOptional(process.env.STRIPE_WEBHOOK_SECRET),
  ERP_API_URL: normalizeOptional(process.env.ERP_API_URL),
  ERP_API_KEY: normalizeOptional(process.env.ERP_API_KEY)
});
