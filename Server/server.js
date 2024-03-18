const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Enable CORS for all routes
app.use(cors());

// Use bodyParser to parse JSON data in the request body
app.use(bodyParser.json());

// Example data
let userData = {
  Username: 'TestUser',
  Age: 25,
  FullLegalName: 'IDK',
  Password: 'TestPassword',
  Email: 'Test@gmail.com',
};

// Route for handling GET requests
app.get('/get-user-data', (req, res) => {
  res.json(userData);
});

// Route for handling POST requests to update user data
app.post('/update-user-data', (req, res) => {
  const updatedData = req.body; // Assuming the client sends the updated data in the request body

  // Update the user data fields individually if provided
  if (updatedData.Username !== undefined) {
    userData.Username = updatedData.Username;
  }

  if (updatedData.Age !== undefined) {
    userData.Age = updatedData.Age;
  }

  if (updatedData.FullLegalName !== undefined) {
    userData.FullLegalName = updatedData.FullLegalName;
  }

  if (updatedData.Password !== undefined) {
    userData.Password = updatedData.Password;
  }

  if (updatedData.Email !== undefined) {
    userData.Email = updatedData.Email;
  }

  res.json({ message: 'User data updated successfully!', updatedData: userData });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
