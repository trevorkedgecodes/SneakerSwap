import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

const Home = (props) => {
  const { loggedIn } = props;
  const navigate = useNavigate();

  // Button function
  const onButtonClick = () => {
    if (loggedIn) {
      // Redirect to Search & Collection
      // Finish later

      // Redirect to Profile page
      navigate('/profile');
    } else if (!loggedIn) {
      // Updated else block with else if condition
      navigate('/login');
    } else {
      // Updated else block to navigate to /profile after /signup
      navigate('/signup');
      navigate('/profile');
    }
  };

  // Responsive button styles
  const buttonStyle = {
    fontSize: '3vw',      // Adjust font size based on viewport width
    padding: '2vh 4vw',   // Adjust padding based on viewport width and height
    maxWidth: '80vw',     // Set a maximum width in viewport width units
    maxHeight: '80vh',    // Set a maximum height in viewport height units
  };

  return (
    <div className="mainContainer">
      <div className={'titleContainer'}>
        <div>Welcome!</div>
      </div>
      <div>This is the landing page.</div>

      <div className={'buttonContainer'}>
        {loggedIn ? (
          <>
            <Button
              className="inputButton"
              variant="primary"
              style={buttonStyle}
              onClick={onButtonClick}
            >
              Search
            </Button>
            <Button
              className="inputButton"
              variant="primary"
              style={buttonStyle}
              onClick={onButtonClick}
            >
              Collection
            </Button>
            <Button
              className="inputButton"
              variant="primary"
              style={buttonStyle}
              onClick={onButtonClick}
            >
              Profile
            </Button>
          </>
        ) : (
          <>
            <Button
              className="inputButton"
              variant="primary"
              style={buttonStyle}
              onClick={() => navigate('/login')}
            >
              Log in
            </Button>
            <Button
              className="inputButton"
              variant="primary"
              style={buttonStyle}
              onClick={() => navigate('/signup')}
            >
              Sign Up
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
