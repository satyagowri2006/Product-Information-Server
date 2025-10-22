const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const filePath = path.join(__dirname, '../data/products.json');
function readProducts() {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}
function writeProducts(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
router.get('/', (req, res) => {
  const products = readProducts();
  res.json(products);
});
router.post('/', (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const products = readProducts();
  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);
  writeProducts(products);

  res.status(201).json({ message: 'Product added successfully', product: newProduct });
});

module.exports = router;
