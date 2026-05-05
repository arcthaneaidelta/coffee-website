const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000; // You can choose any available port, 3000 is common

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Enable parsing of JSON request bodies

// Sample Menu Data (this would eventually come from a database)
const menuItems = [
  { id: 'espresso', img: '/src/assets/img/menu1.jpg', title: 'Espresso', value: '$3.99' },
  { id: 'cappuccino', img: '/src/assets/img/menu2.jpg', title: 'Cappuccino', value: '$4.99' },
  { id: 'latte', img: '/src/assets/img/menu3.jpg', title: 'Latte', value: '$4.49' },
  { id: 'americano', img: '/src/assets/img/menu4.jpg', title: 'Americano', value: '$3.49' },
  { id: 'macchiato', img: '/src/assets/img/menu5.jpg', title: 'Macchiato', value: '$4.79' },
  { id: 'doppio', img: '/src/assets/img/menu6.jpg', title: 'Doppio', value: '$4.29' },
];

// Sample Product Data
const productItems = [
  { id: 'nespresso', img: '/src/assets/img/product1.jpg', title: 'Nespresso', price: '$15.99' },
  { id: 'aeropress', img: '/src/assets/img/product2.jpg', title: 'AeroPress', price: '$15.99' },
  { id: 'chemex', img: '/src/assets/img/product3.jpg', title: 'Chemex', price: '$15.99' },
];

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to the Coffee Shop Backend API!');
});

// Get all menu items
app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

// Get all product items
app.get('/api/products', (req, res) => {
  res.json(productItems);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});