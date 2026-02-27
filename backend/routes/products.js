import express from "express";
import Product from "../models/Product.js";
import Bid from "../models/Bid.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  if (req.user.role !== "manager")
    return res.status(403).json({ msg: "Not allowed" });

  const product = await Product.create(req.body);
  res.json(product);
});

router.get("/", async (req, res) => {
  const products = await Product.find().populate("highestBidder");
  res.json(products);
});

router.post("/:id/bid", protect, async (req, res) => {
  const { amount } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) return res.status(404).json({ msg: "Not found" });
  if (product.status === "CLOSED")
    return res.status(400).json({ msg: "Auction closed" });
  if (amount <= product.highestBid)
    return res.status(400).json({ msg: "Bid too low" });

  product.highestBid = amount;
  product.highestBidder = req.user.id;
  await product.save();

  await Bid.create({
    product: product._id,
    bidder: req.user.id,
    amount
  });

  req.io.emit("bidUpdated", product);

  res.json(product);
});

router.put("/:id/close", protect, async (req, res) => {
  if (req.user.role !== "manager")
    return res.status(403).json({ msg: "Not allowed" });

  const product = await Product.findById(req.params.id);
  product.status = "CLOSED";
  await product.save();

  req.io.emit("auctionClosed", product);

  res.json(product);
});

export default router;