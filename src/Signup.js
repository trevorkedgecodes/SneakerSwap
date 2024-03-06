import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import Button from '@mui/material/Button';

// Uncomment and adjust import paths if you have separate component files
// import Home from './components/Home';
// import Login from './components/Login';
// import Profile from './components/Profile';

function Home() {
  return <div>Home Component</div>; // Replace with your Home component
}

function Login() {
  return <div>Login Component</div>; // Replace with your Login component
}

function Profile() {
  return <div>Profile Component</div>; // Replace with your Profile component
}

function Signup() {
  const [input, setInput] = useState({ Email: '', Password: '', Username: '' });

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('/CSE442-542/2024-Spring/cse-442o/s24semesterproject-codingmuppets/api/login', {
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
    <Router>
      <div className="Signup">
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
          Sign In <span> <Link to="/login"><Button> Sign In</Button></Link> </span>
        </div>
        {/* Define your routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>

        {/* ToastContainer for displaying notifications */}
        <ToastContainer />
      </div>
    </Router>
  );
}

export default Signup;
