const express = require('express');
const cors = require('cors');
const path = require('path');

const songRoutes = require('./routes/songRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/songs', songRoutes);

// Checkout Mock API
app.post('/api/checkout', (req, res) => {
  const { cart } = req.body;
  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  setTimeout(() => {
    res.json({ success: true, orderId: 'ORD-' + Math.floor(Math.random() * 1000000), message: 'Payment successful' });
  }, 1500);
});

// Serve static frontend files
const frontendPath = path.join(__dirname, '../frontend');
app.use('/css', express.static(path.join(frontendPath, 'css')));
app.use('/js', express.static(path.join(frontendPath, 'js')));
app.use('/assets', express.static(path.join(frontendPath, 'assets')));
app.use(express.static(path.join(frontendPath, 'pages')));

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
