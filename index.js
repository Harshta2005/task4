const express = require('express');
const app = express();

app.use(express.json());

// POST route to calculate cart total
app.post('/cart/total', (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ error: "Items must be an array" });
  }

  let total = 0;

  // Loop through items to calculate total
  for (let item of items) {
    total += item.price * item.qty;
  }

  res.json({ total });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
