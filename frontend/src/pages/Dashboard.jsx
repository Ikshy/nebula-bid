import { useEffect, useState } from "react";
import { API } from "../api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import { Link } from "react-router-dom";

const socket = io("http://localhost:5000");

function Dashboard() {
  const [products, setProducts] = useState([]);
  const { logout } = useAuth();

  useEffect(() => {
    fetchProducts();

    socket.on("bidUpdated", (updated) => {
      setProducts(prev =>
        prev.map(p => p._id === updated._id ? updated : p)
      );
    });

    socket.on("auctionClosed", (updated) => {
      setProducts(prev =>
        prev.map(p => p._id === updated._id ? updated : p)
      );
    });

    return () => {
      socket.off("bidUpdated");
      socket.off("auctionClosed");
    };
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  return (
    <div className="container">
      <h2>Auctions</h2>
      <button onClick={logout}>Logout</button>
      <Link to="/create">Create Product</Link>
      {products.map(p => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}

export default Dashboard;