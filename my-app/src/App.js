import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Button from '@mui/material/Button';

function App() {
  const [input, setInput] = useState({
    Email: '',
    Password: '',
    Username: '',
    Age: ' ',
    FullLegalName: '',
  });
  const [userInfo, setUserInfo] = useState(null);

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/update-user-info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      console.log('Server Response:', response);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Server Result:', result);

      // Set the user information in the state
      setUserInfo(result);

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
      <div className="header">Profile Page</div>
      <form onSubmit={handleSubmit}>
        <div className="Email">
          Email <input type="email" id="Email" name="Email" value={input.Email} onChange={handleChange} />
        </div>
        <div className="Password">
          Password <input type="password" id="Password" name="Password" value={input.Password} onChange={handleChange} />
        </div>
        <div className="Age">
          Age <input type="Age" id="Age" name="Age" value={input.Age} onChange={handleChange} />
        </div>
        <div className="FullLegalName">
          FullLegalName <input type="FullLegalName" id="FullLegalName" name="FullLegalName" value={input.FullLegalName} onChange={handleChange} />
        </div>
        <div className="Username">
          Username <input type="text" id="Username" name="Username" value={input.Username} onChange={handleChange} />
          <span>
            <Button type="submit">Submit</Button>
          </span>
        </div>
      </form>

      {/* Display user information */}
      {userInfo && (
        <div className="userInfo">
          <h2>User Information</h2>
          <p>Email: {userInfo.Email}</p>
          <p>Password: {userInfo.Password}</p>
          <p>Age: {userInfo.Age}</p>
          <p>Full Legal Name: {userInfo.FullLegalName}</p>
          <p>Username: {userInfo.Username}</p>
        </div>
      )}

      {/* ToastContainer for displaying notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;
