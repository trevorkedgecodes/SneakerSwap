const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const port = 3000;

// Connect to MongoDB (Assuming you are using MongoDB)
mongoose.connect('mongodb://localhost:27017/your-database', { useNewUrlParser: true, useUnifiedTopology: true });

// Define a mongoose schema and model for your data
const userSchema = new mongoose.Schema({
  Email: String,
  Password: String,
  Username: String,
});

const UserModel = mongoose.model('User', userSchema);

// Middleware to parse JSON requests
app.use(bodyParser.json());

// Handle form submission
app.post('/', async (req, res) => {
  const { Email, Password, Username } = req.body;

  // Check if the user already exists in the database
  const existingUser = await UserModel.findOne({ Email });

  if (existingUser) {
    // User with the same email already exists, return an error response
    return res.json({ error: 'User with this email already exists' });
  }

  // User does not exist, save the new user to the database
  const newUser = new UserModel({ Email, Password, Username });
  await newUser.save();

  // Return a success response
  res.json({ message: 'User created successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
