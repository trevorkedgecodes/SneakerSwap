import React, { useState } from 'react';

import Button from '@mui/material/Button';
import $ from 'jquery';
import { buttonBaseClasses } from '@mui/material';

function App() {
  const [input, Setinput] = useState({ Email: '', Password: '', Username: '' });
  const [result,Outputcreated] = useState('');

  const handlechange = (event) => {
    Setinput({ ...input, [event.target.name]: event.target.value });
  };

  
  const handlesubmission = async (event) => {
    event.preventDefault();
    const form = $(event.target);
    $.ajax({
      type: 'POST',
      url: form.attr('action'),
      data: form.serialize(),
      success: (data) => {
        Outputcreated(data);
      },
    });
  };

  return (
    <div className="App">
      <div className="header">Sign Up</div>
      <form action="http:localhost:3000" method="post" onSubmit={(event) => handlesubmission(event)}>
        <div className="Email">Email <input type="email" id="Email" name="Email" value={input.Email} onChange={(event) => handlechange(event)} /> </div>
        <div className="Password">Password <input type="password" id="Password" name="Password" value={input.Password} onChange={(event) => handlechange(event)} /></div>
        <div className="Username">Username <input type="Username" id="Username" name="Username" value={input.Username} onChange={(event) => handlechange(event)} />
          <span> <button onClick={() => alert("You submitted all your account info successfully")}>
        Submit
   </button></span>
        </div>
      </form>
      <div className="Sign In">Sign In <span> <Button> Sign In</Button> </span>
      </div>
    </div>
  );
}

export default App;