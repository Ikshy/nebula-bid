import { useState } from "react";
import { API } from "../api";

function BidForm({ productId }) {
  const [amount, setAmount] = useState("");

  const placeBid = async (e) => {
    e.preventDefault();
    await API.post(`/products/${productId}/bid`, {
      amount: Number(amount)
    });
    setAmount("");
  };

  return (
    <form onSubmit={placeBid}>
      <input
        type="number"
        placeholder="Your bid"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button>Bid</button>
    </form>
  );
}

export default BidForm;