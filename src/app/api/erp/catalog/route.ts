import { NextResponse } from "next/server";

import { env } from "@/lib/env";
import { listProducts } from "@/lib/services/catalog-service";

export async function GET() {
  const products = await listProducts();

  return NextResponse.json({
    source: env.COMMERCE_DATA_SOURCE,
    products
  });
}
