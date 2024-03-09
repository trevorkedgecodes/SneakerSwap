import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Button from '@mui/material/Button';

function Home() {
  return <div>Home Component</div>;
}

function Login() {
  return <div>Login Component</div>;
}

function Profile() {
  return <div>Profile Component</div>;
}

function Signup() {
  const [input, setInput] = useState({ Email: '', Password: '', Username: '' });

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('/CSE442-542/2024-Spring/cse-442o/s24semesterproject-codingmuppets/api/signup', {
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

      if (result.error) {
        if (result.error.includes('associated with that email')) {
          // Display a specific toast for the email already associated with an account
          toast.error("There's an account associated with that email.");
        } else if (result.error.includes('associated with that username')) {
          // Display a specific toast for the username already associated with an account
          toast.error("There's an account associated with that username.");
        } else {
          // Display a generic error toast for other errors
          toast.error(result.error);
        }
      } else {
        // Assuming your server returns a message upon successful submission
        toast.success(result.message || 'Form submitted successfully!');
      }
    } catch (error) {
      console.error('Form Submission Error:', error.message);

      // Handle error if the submission fails
      toast.error('Form submission failed. Please check the console for details.');
    }
  };

  return (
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
      <ToastContainer />
    </div>
  );
}

export default Signup;
