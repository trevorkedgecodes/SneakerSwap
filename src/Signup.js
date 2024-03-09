import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup(props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [signupStatus, setSignupStatus] = useState('');

  const navigate = useNavigate();

  const onButtonClick = () => {
    navigate("/login");
  };

  // Submit button function
  const handleSubmit = async () => {
    // Display when no username is entered
    if ("" === username) {
      setUsernameError("Please enter your username");
      return;
    }

    // Display when no password is entered
    if ("" === password) {
      setPasswordError("Please enter a password");
      return;
    }

    // Display when no email is entered
    if ("" === email) {
      setEmailError("Please enter an email");
      return;
    }

    // If both username and password are entered, try to fetch from Index.php
    try {
      const response = await fetch("../api/signup", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, username }),
      });

      const data = await response.json();

      if (response.ok) {
        // Showing signup status
        window.alert("Signup successful");
        console.log("Signup successful", data.message);
        setSignupStatus("Signup successful");
        navigate("/login");
      } else {
        if (data.error && data.error.includes('associated with that email')) {
          // Display a specific error for the email already associated with an account
          setEmailError("There's an account associated with that email");
        } else {
          setSignupStatus(data.error || 'Signup failed');
          window.alert("Signup failed");
          console.log("Signup failed", data.message);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setSignupStatus('An error occurred');
    }
  };

  return (
    <div className={"mainContainer"}>
      <div className={"titleContainer"}>
        <div>Signup</div>
      </div>
      <br />
      <div className={"inputContainer"}>
        <input
          value={email}
          placeholder="Enter your email here"
          onChange={(ev) => setEmail(ev.target.value)}
          className={"inputBox"}
        />
        <label className="errorLabel">{emailError}</label>
      </div>
      <br />
      <div className={"inputContainer"}>
        <input
          value={password}
          type="password"
          placeholder="Enter your password here"
          onChange={(ev) => setPassword(ev.target.value)}
          className={"inputBox"}
        />
        <label className="errorLabel">{passwordError}</label>
      </div>
      <br />
      <div className={"inputContainer"}>
        <input
          value={username}
          placeholder="Enter your username here"
          onChange={(ev) => setUsername(ev.target.value)}
          className={"inputBox"}
        />
        <label className="errorLabel">{usernameError}</label>
      </div>
      <br />
      <div>
        <input
          className={"inputButton"}
          type="button"
          onClick={handleSubmit}
          value={"Sign up"}
        />
        <label className="signupStatus">{signupStatus}</label>
      </div>
      <br />
      <div>
        Already have an account?
        <input
          className={'inputButton'}
          type="button"
          onClick={onButtonClick}
          value="Log in"
        />
      </div>
    </div>
  );
}

export default Signup;
