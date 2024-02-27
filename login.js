import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Login(props) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [usernameError, setUsernameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [loginStatus, setLoginStatus] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async () => {

        if ("" === username) {
            setUsernameError("Please enter your username");
            return;
        }

        if ("" === password) {
            setPasswordError("Please enter a password");
            return;
        }

        // fetch("/home/api/login", {
        //     method: 'POST',
        //     headers: {
        //       'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ username, password })
        //   }).then((response)=>{return response.json()}).then((data)=>{console.log(data.result)})

        try {
            const response = await fetch("../codingMuppets/api/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
         })
            const data = await response.json();

            if (data.result === 'success') {
                setLoginStatus("Login successful")
                console.log("Logged in", data)
                window.alert("Login successful")

                setUsername(username)
                //return <Navigate to="/codingMuppets" />;
                props.setLoggedIn(true); 
                props.setUsername(username); 

                navigate("/")
            } else {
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
                placeholder="Enter your password here"
                onChange={ev => setPassword(ev.target.value)}
                className={"inputBox"} />
            <label className="errorLabel">{passwordError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            <input
                className={"inputButton"}
                type="button"
                onClick={handleSubmit}
                value={"Log in"} />
                <label className="loginStatus">{loginStatus}</label>
        </div>
    </div>
}

export default Login;