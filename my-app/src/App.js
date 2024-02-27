import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Button from '@mui/material/Button';
import $ from 'jquery';
import { buttonBaseClasses } from '@mui/material';

function App() {
  const [input, setInput] = useState({ Email: '', Password: '', Username: '' });

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };


  const handleSubmit = async (event) => {
  
  const handlesubmission = async (event) => {

    event.preventDefault();
    const form = $(event.target);

    try {
      const response = await $.ajax({
        type: 'POST',
        url: form.attr('action'),
        data: form.serialize(),
      });

      console.log('Server Response:', response);

      // Assuming your server returns a message upon successful submission
      toast.success(response.message || 'Form submitted successfully!');
    } catch (error) {
      console.error('Form Submission Error:', error);

      // Handle error if the submission fails
      toast.error('Form submission failed. Please try again.');
    }
  };

  return (
    <div className="App">
      <div className="header">Sign Up</div>
      <form action="http://localhost:3000/server.php" method="post" onSubmit={handleSubmit}>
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

      {/* ToastContainer for displaying notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;
