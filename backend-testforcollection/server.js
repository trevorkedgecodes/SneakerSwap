const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Sample username and password (this is just for demonstration, not secure)
const username = 'user';
const password = 'password';

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Middleware for authentication
function authenticate(req, res, next) {
  const { username: reqUsername, password: reqPassword } = req.body;
  if (reqUsername === username && reqPassword === password) {
    next(); // Proceed to the next middleware
  } else {
    res.status(401).send('Unauthorized');
  }
}

// Sample collection data
const sampleCollections = [
  { id: 1, name: 'Sample Collection 1', description: 'This is a sample collection 1.' },
  { id: 2, name: 'Sample Collection 2', description: 'This is a sample collection 2.' },
  { id: 3, name: 'Sample Collection 3', description: 'This is a sample collection 3.' }
];

// Route to handle GET requests for the sample collections
app.get('/api/collections', authenticate, (req, res) => {
  // Send the sample collections data as JSON response
  res.json(sampleCollections);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
