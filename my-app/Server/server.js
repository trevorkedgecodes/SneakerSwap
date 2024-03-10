const express = require('express');
const bodyParser = require('body-parser');
const app = express();

// Sample user data
let user = {
  email: 'user@example.com',
  username: 'sample_user',
  fullLegalName: 'John Doe',
  age: 25,
  password: 'securepassword'
};

// Set up CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Use body-parser to parse POST request body
app.use(bodyParser.json());

// Define a route for /api/user
app.get('/api/user', (req, res) => {
  res.json(user);
});

// Define a route for handling form submissions (POST request)
app.post('/update-user-info', (req, res) => {
  // Update user data with the submitted form data
  user = { ...user, ...req.body };
  res.json(user);
});

// Handle other routes
app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
