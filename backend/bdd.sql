CREATE DATABASE ordersdb;
USE ordersdb;

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orderNumber VARCHAR(50),
  date DATE,
  products INT,
  finalPrice DECIMAL(10,2)
);