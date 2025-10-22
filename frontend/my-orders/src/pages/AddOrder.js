import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const navigate = useNavigate();

  const saveOrder = () => {
    axios.post("http://localhost:8081/orders", {
      orderNumber,
      date: new Date().toISOString().slice(0,10),
      products: 0,
      finalPrice: 0
    }).then(() => navigate("/my-orders"));
  };

  return (
    <div className="container mt-4">
      <h2>Add Order</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Order #"
        value={orderNumber}
        onChange={(e) => setOrderNumber(e.target.value)}
      />
      <button className="btn btn-success" onClick={saveOrder}>Save</button>
    </div>
  );
}
export default AddOrder;
