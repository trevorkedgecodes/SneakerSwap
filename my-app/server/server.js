const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(bodyParser.json());

// In-memory object to store registered users
const registeredUsers = {};

// Serve static files (your React app)
app.use(express.static('build')); // Assuming your React app is built into the 'build' directory

// Handle form submissions
app.post('/', (req, res) => {
  const { Email, Password, Username } = req.body;

  // Check if the email already exists in the registered users object
  if (registeredUsers[Email]) {
    // Log the email for debugging
    console.log('Account already exists:', Email);

    // Email already exists, respond with a message
    res.json({ message: 'Account already exists in the database. Please use a different Username.' });
  } else {
    // Email doesn't exist, proceed with saving to the registered users object
    registeredUsers[Email] = { Password, Username };

    // Send a response (adjust as needed)
    res.json({ message: 'Form submitted successfully!' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
