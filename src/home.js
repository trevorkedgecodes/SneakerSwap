import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'


const Home = (props) => {
  const { loggedIn, username } = props
  const navigate = useNavigate()

  const loginClick = () => {
    navigate('/login')
  }

  const signupClick = () => {
    navigate('/signup')
  }

  // Button function
  const onButtonClick = () => {
    if (loggedIn){
        // Redirect to Search & Collection
        // Finish later

        // Redirect to Profile page
        //props.setUsername(username);    
        navigate('/profile', { state: { username: username } });


    } else {
        navigate("/login")
    }
  }

  return (
    <div className="mainContainer">
        {loggedIn ? (< div className='titleContainer'>Welcome!  {username}</div>
           ): (<div>
            <div className='titleContainer'>Welcome! </div>
              <div>This is the landing page.
                <br />Please log in to use our website!</div>
              </div>)}
  
  {loggedIn ? (
    <div className={'navContainer'}>
      <input
        className={'inputButton'}
        type="button"
        // onClick={onButtonClick}
        value="Search"
      />
      <input
        className={'inputButton'}
        type="button"
        // onClick={onButtonClick}
        value="Collection"
      />
      <input
        className={'inputButton'}
        type="button"
        onClick={onButtonClick}
        value="Profile"
      />
    </div>
  ) : (
    <div  className={'navContainer'}>
      
      <input
        className={'inputButton'}
        type="button"
        onClick={loginClick}
       value="Log in"
      />
      <input
        className={'inputButton'}
        type="ClickButton"
        onClick={signupClick}
        value="Sign up"
       />
    
    </div>
  )}
      
      {/* <div className={'buttonContainer'}>
        <input
          className={'inputButton'}
          type="button"
          onClick={onButtonClick}
          value={loggedIn ? 'Click to Search' : 'Log in'}
        />
        {loggedIn ? <div>Your username is {username}</div> : <div />}
      </div> */}
    </div>
  )
}

export default Home