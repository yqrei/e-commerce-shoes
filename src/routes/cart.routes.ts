// @ts-nocheck
import { Router } from "express";
import Cart from "../models/Cart";
import Product from "../models/Product";

const router = Router();

/**
 * ADD PRODUCT TO CART
 */
router.post("/add", async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ error: "productId is required" });
    }

    const product = await Product.findById(productId);
    if (!product || product.stock === 0) {
      return res.status(404).json({ error: "Product not available" });
    }

    let cart = await Cart.findOne();

    if (!cart) {
      cart = await Cart.create({
        items: [{ product: productId, quantity: 1 }],
      });
    } else {
      const item = cart.items.find(
        (i) => i.product.toString() === productId
      );

      if (item) {
        item.quantity += 1;
      } else {
        cart.items.push({ product: productId, quantity: 1 });
      }

      await cart.save();
    }

    res.json({ message: "Product added to cart 🛒", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET CART
 */
router.get("/", async (req, res) => {
  const cart = await Cart.findOne().populate("items.product");
  res.json(cart);
});

/**
 * REMOVE PRODUCT FROM CART
 */
router.delete("/remove/:productId", async (req, res) => {
  const { productId } = req.params;

  const cart = await Cart.findOne();
  if (!cart) return res.json({ message: "Cart is empty" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  res.json(cart);
});

/**
 * CLEAR CART
 */
router.delete("/clear", async (req, res) => {
  await Cart.deleteMany();
  res.json({ message: "Cart cleared 🧹" });
});

export default router;
