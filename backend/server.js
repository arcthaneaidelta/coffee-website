const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory users (email -> {password})
const users = {};

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../'))); // Serve frontend

// Auth API endpoints
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }
  if (users[email]) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }
  users[email] = { password };
  res.json({ success: true, message: 'Signup successful. Please login.' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }
  const user = users[email];
  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Please sign up first, we cannot find your account' });
  }
  res.json({ success: true, token: email, message: 'Login successful' });
});

// Cart API endpoints
app.post('/api/cart/add', (req, res) => {
  // Simulate cart add - in real, use DB like MongoDB
  const { id, title, price, img } = req.body;
  // Here you would save to DB/user cart
  res.json({ success: true, message: `${title} added to cart`, item: { id, title, price, img } });
});

app.get('/api/cart', (req, res) => {
  // Fetch user cart from DB
  res.json({ cart: [], totalItems: 0, totalAmount: 0 }); // Placeholder
});

app.put('/api/cart/update/:id', (req, res) => {
  const { qty } = req.body;
  res.json({ success: true });
});

app.delete('/api/cart/remove/:id', (req, res) => {
  res.json({ success: true });
});

app.post('/api/orders', (req, res) => {
  const { cartItems, subtotal, tax, grandTotal } = req.body;
  // Process order, save to DB
  res.json({ success: true, orderId: 'ORD-' + Date.now(), receipt: { cartItems, subtotal, tax, grandTotal } });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

