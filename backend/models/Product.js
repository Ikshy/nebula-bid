import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    startingPrice: Number,
    highestBid: { type: Number, default: 0 },
    highestBidder: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["OPEN", "CLOSED"], default: "OPEN" }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);