const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Mock database with user information including type of shoe
const users = [
  { id: 1, name: 'John Doe', shoeType: 'Running Shoes' },
  { id: 2, name: 'Jane Smith', shoeType: 'Sneakers' },
  { id: 3, name: 'Alice Johnson', shoeType: 'Boots' },
  { id: 4, name: 'Bob Brown', shoeType: 'Sandals' }
];

// Mock shoe collections for users
const userCollections = {
  1: ['Running Shoes', 'Casual Shoes'],
  2: ['Sneakers', 'Running Shoes'],
  3: ['Boots', 'Hiking Shoes'],
  4: ['Sandals', 'Flip Flops']
};

// Search endpoint
app.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }

  // Filter users by name or shoe type that contain the search query
  const searchResults = users.filter(user =>
    user.name.toLowerCase().includes(q.toLowerCase()) ||
    user.shoeType.toLowerCase().includes(q.toLowerCase())
  );
  res.json(searchResults);
});

// Follow endpoint
app.get('/follow', (req, res) => {
  const userId = req.query.userId;
  if (!userId) {
    return res.status(400).json({ error: 'User ID is required' });
  }

  // Find the user with the specified ID
  const user = users.find(user => user.id === parseInt(userId));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Get the followed person's shoe collection
  const followedUserCollection = userCollections[user.id];

  // Log the action
  console.log(`User ${user.name} with ID ${user.id} followed`);

  // Send a success response with followed person's shoe collection
  res.status(200).json({ message: `You followed ${user.name}`, shoeCollection: followedUserCollection });
});

// Endpoint to fetch followed collections
app.get('/followed-collections', (req, res) => {
  const followedUserId = req.query.followedUserId;
  if (!followedUserId) {
    return res.status(400).json({ error: 'Followed User ID is required' });
  }

  // Find the followed user
  const followedUser = users.find(user => user.id === parseInt(followedUserId));
  if (!followedUser) {
    return res.status(404).json({ error: 'Followed User not found' });
  }

  // Get the followed user's shoe collection
  const followedUserCollection = userCollections[followedUser.id];

  // Send the followed user's shoe collection
  res.status(200).json(followedUserCollection);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
