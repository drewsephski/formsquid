import { Polar } from "@polar-sh/sdk";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const POLAR_ACCESS_TOKEN = process.env.POLAR_ACCESS_TOKEN;
const POLAR_ORGANIZATION_ID = process.env.POLAR_ORGANIZATION_ID;

if (!POLAR_ACCESS_TOKEN) {
  console.error("❌ POLAR_ACCESS_TOKEN is not set");
  process.exit(1);
}

if (!POLAR_ORGANIZATION_ID) {
  console.error("❌ POLAR_ORGANIZATION_ID is not set");
  process.exit(1);
}

const polar = new Polar({
  accessToken: POLAR_ACCESS_TOKEN,
  server: "sandbox",
});

console.log("📡 Listing products from Polar sandbox...");

const result = await polar.products.list({ organizationId: POLAR_ORGANIZATION_ID });

let totalProducts = 0;

for await (const page of result) {
  const products = (page as any).data || (page as any).items || [];
  totalProducts += products.length;

  for (const product of products) {
    console.log(`📦 ${product.name}`);
    console.log(`   ID: ${product.id}`);
    console.log(`   Type: ${product.type}`);
    if (product.prices && product.prices.length > 0) {
      console.log(`   Prices:`);
      for (const price of product.prices) {
        console.log(`     - ${price.amount} ${price.currency.toUpperCase()} ${price.type === "recurring" ? `(${price.recurring_interval})` : ""}`);
      }
    }
    console.log();
  }
}

console.log(`\nFound ${totalProducts} products total\n`);
