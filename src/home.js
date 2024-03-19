import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import Link and useNavigate
import { Button } from 'react-bootstrap';

const Home = (props) => {
  const { loggedIn } = props;
  const navigate = useNavigate(); // Use navigate hook

  // Button function
  const onButtonClick = (path) => {
    navigate(path);
  };

  // Inline styles for buttons
  const buttonStyle = {
    fontSize: '1.5rem',  // Responsive font size
    padding: '1rem 2rem',  // Responsive padding
  };

  // Media query for smaller screens
  const mobileMediaQuery = '@media only screen and (max-width: 768px)';

  return (
    <div className="mainContainer">
      <div className={'titleContainer'}>
        <div>Welcome!</div>
      </div>
      <div>This is the landing page.</div>

      <div className={'buttonContainer'}>
        {/* Use Link instead of onClick */}
        <Link to="/collectionpage">
          <Button
            className="inputButton"
            variant="primary"
            style={{
              ...buttonStyle,
              [mobileMediaQuery]: {
                fontSize: '1rem',
                padding: '0.5rem 1rem',
              },
            }}
          >
            Collection
          </Button>
        </Link>
        {loggedIn ? (
          <>
            <Button
              className="inputButton"
              variant="primary"
              style={{
                ...buttonStyle,
                [mobileMediaQuery]: {
                  fontSize: '1rem',
                  padding: '0.5rem 1rem',
                },
              }}
              onClick={() => onButtonClick('/profile')}
            >
              Profile
            </Button>
          </>
        ) : (
          <>
            <Button
              className="inputButton"
              variant="primary"
              style={{
                ...buttonStyle,
                [mobileMediaQuery]: {
                  fontSize: '1rem',
                  padding: '0.5rem 1rem',
                },
              }}
              onClick={() => onButtonClick('/login')}
            >
              Log in
            </Button>
            <Button
              className="inputButton"
              variant="primary"
              style={{
                ...buttonStyle,
                [mobileMediaQuery]: {
                  fontSize: '1rem',
                  padding: '0.5rem 1rem',
                },
              }}
              onClick={() => onButtonClick('/signup')}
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
