const http = require('http');
const { parse } = require('url');

// Sample user data
let user = {
  email: 'user@example.com',
  username: 'sample_user',
  realName: 'John Doe',
  age: 25,
  password: 'securepassword'
};

const server = http.createServer((req, res) => {
  // Parse the request URL
  const { pathname } = parse(req.url);

  // Enable CORS (manually set headers)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'GET' && pathname === '/api/user') {
    // Set response headers
    res.writeHead(200, {
      'Content-Type': 'application/json'
    });

    // Send the user data as the response back to the frontend
    res.end(JSON.stringify(user));
  } else if (req.method === 'POST' && pathname === '/update-user-info') {
    // Handle the POST request and update user information
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        
        // Update user information based on the received data
        user = { ...user, ...data };

        // Send a JSON response confirming the successful update
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'User information updated successfully', user }));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON data in the request body' }));
      }
    });
  } else {
    // Handle other routes or methods
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

const port = 3000; // You can change this port to any available port you prefer

// Start the server
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
