import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Manager only: get all bidders
router.get("/", protect, async (req, res) => {
  if (req.user.role !== "manager") {
    return res.status(403).json({ msg: "Not allowed" });
  }

  const users = await User.find({ role: "bidder" });
  res.json(users);
});

export default router;