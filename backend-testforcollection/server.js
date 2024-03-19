// Import necessary modules
const express = require('express');

// Create Express application
const app = express();
const port = 3000; // Port for the server to listen on

// Sample collection data
const sampleCollection = [
  { id: 1, name: 'Collection 1', description: 'This is the first collection.' },
  { id: 2, name: 'Collection 2', description: 'This is the second collection.' },
  { id: 3, name: 'Collection 3', description: 'This is the third collection.' }
];

// Route to handle GET requests for the sample collection
app.get('/api/collections', (req, res) => {
  // Simulate delay for demonstration purposes (you may remove this in production)
  setTimeout(() => {
    res.json(sampleCollection);
  }, 1000); // Delay for 1 second
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
