import BidForm from "./BidForm";
import { API } from "../api";

function ProductCard({ product }) {

  const closeAuction = async () => {
    await API.put(`/products/${product._id}/close`);
  };

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p>Status: {product.status}</p>
      <p>Highest Bid: {product.highestBid}</p>

      {product.status === "OPEN" && <BidForm productId={product._id} />}
      {product.status === "OPEN" && <button onClick={closeAuction}>Close</button>}
    </div>
  );
}

export default ProductCard;