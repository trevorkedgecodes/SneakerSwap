import React from 'react';
//import './SigninorLogin.css';
import Button from '@mui/material/Button';
import $ from "jquery"; 
import { useState } from 'react';
import { form, FormGroup, FormControl, ControlLabel } from 'react';
//import e from 'cors';
//const [input,Setinput]= useState("");
//const [result,Outputcreated]= useState(""); 
//const handlechange= (event) =>{
  //  Setinput(event.target.value);
//}
function App(){
const SigninorLogin= ()=> {
const [input,Setinput]= useState({Email:"", Password:"", Username:""});
const [emailinput,emailSetinput]= useState("")
const [passwordinput,passwordSetinput]= useState("");
const [result,Outputcreated]= useState(""); 
const handlechange = (event) => {
     console.log(event.target.value)
     Setinput({...input,[event.target.name]:event.target.value
    })
    };

    const handlesubmission = async (event) => {
        event.preventDefault();
        const form = $(event.target);
        $.ajax({
            type: "POST",
            url: form.attr("action"),
            data: form.serialize(),
            success: (data) => {
                Outputcreated(data);
            },
        });
        
    };

    return (
        <div className='App'>
            <div className="header">Sign Up</div>
            <form action = "http://localhost:3000/" method="post" onSubmit={(event) => handlesubmission(event)}>
                <div className="Email">
                    Email <input type="Email" id="Email" name="Email" value={input.email} onChange={(event) => handlechange(event)} /></div>
                <div className="Password">  Password <input type="Password" id="Password" name="Password" value={input.password} onChange={(event) => handlechange(event)} />
                </div>
                <div className="Username">Username <input type="text" id="Username" name="Username" value={input.Username} onChange={(event) => handlechange(event)} /><span> <Button type="submit">Submit</Button> </span>
                
                </div>
            </form>
            <div className="Sign In">
                Sign In <span> <Button> Sign In</Button> </span>
            </div>
        </div>
    );
};
}
export default App