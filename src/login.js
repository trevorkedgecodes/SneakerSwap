import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Login(props) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [usernameError, setUsernameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [loginStatus, setLoginStatus] = useState('');

    const navigate = useNavigate();

    const onButtonClick = () => {
        
        navigate("/signup")
    }
      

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

        // Not working
        // fetch("/home/api/login", {
        //     method: 'POST',
        //     headers: {
        //       'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ username, password })
        //   }).then((response)=>{return response.json()}).then((data)=>{console.log(data.result)})

        // If both username and password is entered, try to fetch from Index.php
        try {
            const response = await fetch("../api/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
         })
            const data = await response.json();

            // Username and password matches
            if (data.result === 'success') {
                // Showing login status
                setLoginStatus("Login successful")
                console.log("Logged in", data.message)
                window.alert("Login successful")

                // Set login status of landing page
                setUsername(username)
                props.setLoggedIn(true); 
                props.setUsername(username); 

                // Redirect to profile page
                navigate("/")
            } else {

                // Login failed
                window.alert("Username/Password incorrect")

                setLoginStatus(data.result);
            }

        } catch (error) {
            console.error('Error:', error);
            setLoginStatus('An error occurred');
        }
    };

  

    

    return <div className={"mainContainer"}>
        <div className={"titleContainer"}>
            <div>Login</div>
        </div>
        <br />
        <div className={"inputContainer"}>
            <input
                value={username}
                placeholder="Enter your username here"
                onChange={ev => setUsername(ev.target.value)}
                className={"inputBox"} />
            <label className="errorLabel">{usernameError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            <input
                value={password}
                type="password"
                placeholder="Enter your password here"
                onChange={ev => setPassword(ev.target.value)}
                className={"inputBox"} />
            <label className="errorLabel">{passwordError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            <input
                className={"inputButton"}
                type="ClickButton"
                onClick={handleSubmit}
                value={"Log in"} />
                <label className="errorLabel">{loginStatus}</label>
        </div>
        <br />
        <div>
            Create a new account?
            <input
                 className={'inputButton'}
                 type="button"
                 onClick={onButtonClick}
                 value="Sign up"
      />
      
        </div>
        <br />
        <div>
            <input
                 className={'button'}
                 type="button"
                 onClick={onButtonClick}
                 value="Forget Username/Password?"
      />
      
        </div>
    </div>
}

export default Login;