import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Button from '@mui/material/Button';
import $ from 'jquery';

function App() {
  const [input, setInput] = useState({ Email: '', Password: '', Username: '', FullName: '', Birthage:'' });

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/server.php', {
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
          
        </div>
       < div className="Full Name">
          Username <input type="text" id="Full Name" name="Full Name" value={input.FullName} onChange={handleChange} />
        </div>
        <div className="BirthAge">
          Birthage <input type="text" id="BirthAge" name="BirthAge" value={input.Birthage} onChange={handleChange} />
          
        </div>
      </form>
      

      {/* ToastContainer for displaying notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;
