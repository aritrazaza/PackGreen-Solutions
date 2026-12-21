import { PRODUCT_CATEGORIES } from "../src/assets/products.js";
import fs from "fs";

const esc = (s) => "'" + String(s).replace(/'/g, "''") + "'";
let catId = 0;
let itemId = 0;
const catLines = [];
const itemLines = [];

for (const c of PRODUCT_CATEGORIES) {
  catId++;
  catLines.push(
    `INSERT INTO product_categories (id, slug, name, sort_order) VALUES (${catId}, ${esc(c.slug)}, ${esc(c.name)}, ${catId});`
  );
  for (const it of c.items) {
    itemId++;
    itemLines.push(
      `INSERT INTO products (category_id, name, image_path, is_active) VALUES (${catId}, ${esc(it.name)}, ${esc(it.image)}, 1);`
    );
  }
}

const sql = `-- Seed data generated from src/assets/products.js
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE products;
TRUNCATE TABLE product_categories;
SET FOREIGN_KEY_CHECKS = 1;

${catLines.join("\n")}

${itemLines.join("\n")}
`;

fs.mkdirSync("database", { recursive: true });
fs.writeFileSync("database/seed.sql", sql);
console.log(`cats ${catId} items ${itemId}`);
