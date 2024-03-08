import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = (props) => {
  const { loggedIn, username } = props
  const navigate = useNavigate()

  // Button function
  const onButtonClick = () => {
    if (loggedIn){
        // Redirect to Search & Collection
        // Finish later

        // Redirect to Profile page
        //props.setUsername(username); 

        navigate('/profile', { state: { username: props.username } });

    } else {
        navigate("/login")
    }
  }

  return (
    <div className="mainContainer">
      <div className={'titleContainer'}>
        <div>Welcome!</div>
      </div>
      <div>This is the landing page.</div>

  
  {loggedIn ? (
    <div className={'loggedinButtonContainer'}>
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
    <div  className={'buttonContainer'}>
    <input
      className={'inputButton'}
      type="button"
      onClick={onButtonClick}
      value="Log in"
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