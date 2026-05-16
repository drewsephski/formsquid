import { Polar } from "@polar-sh/sdk";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const POLAR_ACCESS_TOKEN = process.env.POLAR_ACCESS_TOKEN;

if (!POLAR_ACCESS_TOKEN) {
  console.error("❌ POLAR_ACCESS_TOKEN is not set");
  process.exit(1);
}

const polar = new Polar({
  accessToken: POLAR_ACCESS_TOKEN,
  server: "sandbox",
});

console.log("📡 Listing products from Polar sandbox...");

const products = await polar.products.list();

const items = products.items || [];

console.log(`\nFound ${items.length} products:\n`);

for (const product of items) {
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
