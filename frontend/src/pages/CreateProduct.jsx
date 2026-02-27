import { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

function CreateProduct() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/products", form);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Create Product</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" onChange={e => setForm({...form, title: e.target.value})} />
        <input placeholder="Description" onChange={e => setForm({...form, description: e.target.value})} />
        <input type="number" placeholder="Starting Price" onChange={e => setForm({...form, startingPrice: Number(e.target.value)})} />
        <button>Create</button>
      </form>
    </div>
  );
}

export default CreateProduct;