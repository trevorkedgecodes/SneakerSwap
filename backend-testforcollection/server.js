// Import necessary modules
const express = require('express');

// Create Express application
const app = express();
const port = 3000; // Port for the server to listen on

// Sample collection data
const sampleCollections = [
  { id: 1, name: 'Sample Collection 1', description: 'This is a sample collection 1.' },
  { id: 2, name: 'Sample Collection 2', description: 'This is a sample collection 2.' },
  { id: 3, name: 'Sample Collection 3', description: 'This is a sample collection 3.' }
];

// Route to handle GET requests for the sample collections
app.get('/api/collections', (req, res) => {
  // Send the sample collections data as JSON response
  res.json(sampleCollections);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
