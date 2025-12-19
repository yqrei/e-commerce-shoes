import { Router } from "express";

const router = Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Admin route works ✅");
});

// ADD PRODUCT ROUTE
router.post("/add-product", (req, res) => {
  const { name, price, size, stock } = req.body;

  if (!name || !price || !size || !stock) {
    return res.status(400).json({ message: "Missing fields" });
  }

  res.json({
    message: "Product added successfully ✅",
    product: { name, price, size, stock },
  });
});

export default router;
