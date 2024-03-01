import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Button from '@mui/material/Button';

function App() {
  const [input, setInput] = useState({ Email: '', Password: '', Username: '' });

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('../coding/Muppets/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Server Response:', result);

      // Assuming your server returns a message upon successful submission
      toast.success(result.message || 'Form submitted successfully!');
    } catch (error) {
      console.error('Form Submission Error:', error.message);

      // Handle error if the submission fails
      toast.error('Form submission failed. Please check the console for details.');
    }
  };

  return (
    <div className="App">
      <div className="header">Sign Up</div>
      <form onSubmit={handleSubmit}>
        <div className="Email">
          Email <input type="email" id="Email" name="Email" value={input.Email} onChange={handleChange} />
        </div>
        <div className="Password">
          Password <input type="password" id="Password" name="Password" value={input.Password} onChange={handleChange} />
        </div>
        <div className="Username">
          Username <input type="text" id="Username" name="Username" value={input.Username} onChange={handleChange} />
          <span>
            <Button type="submit">Submit</Button>
          </span>
        </div>
      </form>
      <div className="Sign In">
        Sign In <span> <Button> Sign In</Button> </span>
      </div>
      <BrowserRouter basename='/codingMuppets'>
        <Routes>
          <Route path="/" /*element={<Home Username={Username} Username={Username} setLoggedIn={setLoggedIn} />}*/ />
          <Route path="/App" /*element={<Login setLoggedIn={setLoggedIn} setUsername={setUsername} />}*/ />
          <Route path="/profile" /*element={<Profile setLoggedIn={setLoggedIn} setUsername={setUsername} />}*/ />

        </Routes>
      </BrowserRouter>

      {/* ToastContainer for displaying notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;
