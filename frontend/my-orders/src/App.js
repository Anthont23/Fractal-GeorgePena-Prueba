import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyOrders from "./pages/MyOrders";
import AddOrder from "./pages/AddOrder";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/add-order/:id?" element={<AddOrder />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
