require("dotenv").config();
const mongoose = require("mongoose");
const { Product, VALID_BRANDS, VALID_TYPES } = require("../models/Product");

const makeProducts = () => {
  // 5 brands × 6 products = 30 total
  // 3 types reused across products
  const products = [];

  let counter = 1;

  for (const brand of VALID_BRANDS) {
    for (let i = 1; i <= 6; i++) {
      const type = VALID_TYPES[(counter - 1) % VALID_TYPES.length];

      products.push({
  name: `${brand} ${type} Shoe ${i}`,
  brand,
  type,
  price: 59 + counter * 5,
  imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
    `${brand}-${type}-shoe-${i}`
  )}/600/600`,
  description: `Comfortable ${type.toLowerCase()} shoes from ${brand}, designed for everyday wear.`
});


      counter++;
    }
  }

  return products;
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB. Seeding...");

    // Clear old products first to avoid duplicates
    await Product.deleteMany({});
    console.log("Cleared existing products.");

    const products = makeProducts();
    const inserted = await Product.insertMany(products);

    console.log(`Seed complete. Inserted ${inserted.length} products.`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err.message);
    process.exit(1);
  }
};

seed();
