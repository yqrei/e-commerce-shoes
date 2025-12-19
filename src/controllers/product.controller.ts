import { Request, Response } from "express";
import Product from "../models/Product";

/**
 * ADD PRODUCT (ADMIN)
 */
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, size, stock } = req.body;

    if (!name || !price || !size || stock === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const product = await Product.create({
      name,
      price,
      size,
      stock
    });

    res.json({
      message: "Product saved to MongoDB ✅",
      product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET ALL PRODUCTS
 */
export const getAllProducts = async (_req: Request, res: Response) => {
  const products = await Product.find();
  res.json(products);
};
