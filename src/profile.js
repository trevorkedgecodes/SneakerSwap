import React, { useState, useEffect } from 'react';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import Button from '@mui/material/Button';

function Profile() {
  const [input, setInput] = useState({
    email: '',
    password: '',
    username: '',
    age: '',
    fullLegalName: '',
  });
  const [userInfo, setUserInfo] = useState(null);

  const handleChange = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('../s24semesterproject-codingmuppets/api/signup', {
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
      alert(result.message || 'Form submitted successfully!');
    } catch (error) {
      console.error('Form Submission Error:', error.message);

      // Handle error if the submission fails
      alert('Form submission failed. Please check the console for details.');
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/user');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        console.log('User Information:', data); // Log the received data
        setUserInfo(data);

        // Set the input fields to the fetched user data
        setInput({
          email: data.email,
          password: data.password,
          username: data.username,
          age: data.age,
          fullLegalName: data.fullLegalName,
        });
      } catch (error) {
        console.error('Error fetching user data:', error.message);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="profile">
      <div className="header">Profile Page</div>
      <form onSubmit={handleSubmit}>
        <div className="Email">
          Email <input type="text" id="Email" name="email" value={input.email} onChange={handleChange} />
        </div>
        <div className="Password">
          Password <input type="text" id="Password" name="password" value={input.password} onChange={handleChange} />
        </div>
        <div className="Age">
          Age <input type="text" id="Age" name="age" value={input.age} onChange={handleChange} />
        </div>
        <div className="FullLegalName">
          Full Legal Name <input type="text" id="FullLegalName" name="fullLegalName" value={input.fullLegalName} onChange={handleChange} />
        </div>
        <div className="Username">
          Username <input type="text" id="Username" name="username" value={input.username} onChange={handleChange} />
          <div className={"inputContainer"}>
            <input
                className={"inputButton"}
                type="button"
                onClick={handleSubmit}
                // Finish handleSubmit function later
                value={"Submit"} />
        </div>
        </div>
      </form>

      {/* Display user information */}
      {userInfo && (
        <div className="userInfo">
          <h2>User Information</h2>
          <p>Email: {userInfo.email}</p>
          <p>Password: {userInfo.password}</p>
          <p>Full Legal Name: {userInfo.fullLegalName}</p>
          <p>Age: {userInfo.age}</p>
          <p>Username: {userInfo.username}</p>
        </div>
      )}

      {/* ToastContainer for displaying notifications */}
      {/* <ToastContainer /> */}
    </div>
  );
}

export default Profile;