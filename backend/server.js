import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "ordersdb"
});

app.get("/orders", (req, res) => {
  db.query("SELECT * FROM orders", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/orders", (req, res) => {
  const { orderNumber, date, products, finalPrice } = req.body;
  db.query("INSERT INTO orders (orderNumber, date, products, finalPrice) VALUES (?,?,?,?)",
    [orderNumber, date, products, finalPrice],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Order created");
    });
});

app.listen(8081, () => console.log("Server running on port 8081"));
