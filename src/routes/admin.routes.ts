import { Router } from "express";
import Product from "../models/Product";

console.log("✅ admin.routes.ts FILE LOADED");

const router = Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "Admin route works ✅" });
});

// ADD PRODUCT
router.post("/add-product", async (req, res) => {
  try {
    const { name, price, size, stock } = req.body;

    if (!name || !price || !size || stock === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const product = await Product.create({
      name,
      price,
      size,
      stock,
    });

    res.json({
      message: "Product added successfully ✅",
      product,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET ALL PRODUCTS
router.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;
