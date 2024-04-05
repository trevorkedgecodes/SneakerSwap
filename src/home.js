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
      navigate('/globalcollectionpage');
      navigate('/collectionpage')
      navigate('/profile');
      navigate('/collectionpage');
    } else if (!loggedIn) {
      // Updated else block with else if condition
      navigate('/collectionpage');
      navigate('/globalcollectionpage');
      navigate('/login');
      navigate('/collectionpage');
    } else {
      // Updated else block to navigate to /profile after /signup
      navigate('/signup');
      navigate('/globalcollectionpage');
      navigate('/profile');
      navigate('/collectionpage');
    }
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
              onClick={onButtonClick}
            >
              Search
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
              onClick={onButtonClick}
            >
              Collection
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
              onClick={onButtonClick}
            >
              Available shoes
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
              style={{
                ...buttonStyle,
                [mobileMediaQuery]: {
                  fontSize: '1rem',
                  padding: '0.5rem 1rem',
                },
              }}
              onClick={() => navigate('/login')}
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
              onClick={() => navigate('/signup')}
            >
              Sign Up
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
              onClick={() => navigate('/collectionpage')}
            >
              Collection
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
              onClick={() => navigate('/globalcollectionpage')}
            >
              Available Shoes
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
              onClick={() => navigate('/followpage')}
            >
              Followpage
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
              onClick={() => navigate('/FollowedCollectionafterfollowing')}
            >
              Followed Page
            </Button>

          </>
        )}
      </div>
    </div>
  );
};

export default Home;
