const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Sample collection data with image URLs
const sampleCollections = [
  { 
    id: 1, 
    name: 'Sample Collection 1', 
    description: 'This is a sample collection 1.', 
    imageUrl: 'https://www.adidas.com/us/runfalcon-3-running-shoes/HP7557.html' 
  },
  { 
    id: 2, 
    name: 'Sample Collection 2', 
    description: 'This is a sample collection 2.', 
    imageUrl: 'https://example.com/image2.jpg' 
  },
  { 
    id: 3, 
    name: 'Sample Collection 3', 
    description: 'This is a sample collection 3.', 
    imageUrl: 'https://example.com/image3.jpg' 
  }
];

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Middleware for authentication (if needed)
function authenticate(req, res, next) {
  // Implement your authentication logic here
  // For simplicity, this middleware will always allow access
  next(); // Proceed to the next middleware
}

// Route to handle GET requests for the sample collections
app.get('/api/collections', authenticate, (req, res) => {
  // Send the sample collections data as JSON response
  res.json(sampleCollections);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
