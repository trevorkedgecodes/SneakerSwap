const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Directory to store uploaded images
const uploadDirectory = path.join(__dirname, 'uploads');

// Ensure the upload directory exists
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory);
}

// Middleware to parse JSON bodies
app.use(express.json());

// Route to handle GET requests for shoe data
app.get('/api/shoes', (req, res) => {
  // Sample shoe data with image file names
  const sampleShoes = [
    {
      id: 1,
      name: 'Sneaker 1',
      description: 'Comfortable sneaker with cushioned sole',
      material: 'Synthetic',
      price: 50,
      imageUrl: 'https://www.adidas.com/us/runfalcon-3-running-shoes/HP7557.html', // File name of the image for Sneaker 1
    },
    {
      id: 2,
      name: 'Boots 1',
      description: 'Stylish leather boots for any occasion',
      material: 'Leather',
      price: 100,
      imageUrl: 'https://www.justinboots.com/en/conductor-8-inch-lace-up-work-boot-14454.html?dwvar_14454_color=Hazel%20Brown', // File name of the image for Boots 1
    },
    // Add more shoe data with image file names as needed
  ];

  res.json(sampleShoes);
});

// Route to serve images
app.use('/images', express.static(uploadDirectory));

// Route to handle file uploads
app.post('/api/upload', (req, res) => {
  const file = req.body.file; // Assuming the file is sent in the request body as 'file'
  if (!file) {
    return res.status(400).send('No file uploaded');
  }

  // Decode the base64 data and save it to a file
  const base64Data = file.replace(/^data:image\/\w+;base64,/, '');
  const fileName = 'image_' + Date.now() + '.jpg'; // Generate a unique file name
  const filePath = path.join(uploadDirectory, fileName);

  fs.writeFile(filePath, base64Data, { encoding: 'base64' }, (err) => {
    if (err) {
      console.error('Error saving file:', err);
      return res.status(500).send('Error saving file');
    }
    res.send('File uploaded successfully');
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
