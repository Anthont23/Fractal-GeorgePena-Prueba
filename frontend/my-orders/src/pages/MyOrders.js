import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8081/orders")
         .then(res => setOrders(res.data))
         .catch(err => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2>My Orders</h2>
      <Link to="/add-order" className="btn btn-primary mb-3">Add Order</Link>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th><th>Order #</th><th>Date</th><th># Products</th><th>Final Price</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.orderNumber}</td>
              <td>{o.date}</td>
              <td>{o.products}</td>
              <td>${o.finalPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default MyOrders;
