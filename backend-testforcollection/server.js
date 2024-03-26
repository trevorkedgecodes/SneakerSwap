// Import necessary modules
const express = require('express');

// Create Express application
const app = express();
const port = 3000; // Port for the server to listen on

// Sample shoe data
const sampleShoes = [
  {
    id: 1,
    name: 'Sneaker 1',
    description: 'Comfortable sneaker with cushioned sole',
    material: 'Synthetic',
    price: 50,
  },
  {
    id: 2,
    name: 'Boots 1',
    description: 'Stylish leather boots for any occasion',
    material: 'Leather',
    price: 100,
  },
  // Add more shoe data as needed
];

// Route to handle GET requests for the sample shoes
app.get('/api/shoes', (req, res) => {
  // Send the sample shoes data as JSON response
  res.json(sampleShoes);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
