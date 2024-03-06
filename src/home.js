import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = (props) => {
  const { loggedIn, username } = props;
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

  return (
    <div className="mainContainer">
      <div className={'titleContainer'}>
        <div>Welcome!</div>
      </div>
      <div>This is the landing page.</div>

      <div className={'buttonContainer'}>
        {loggedIn ? (
          <div>
            <input
              className={'inputButton'}
              type="button"
              value="Search"
            />
            <input
              className={'inputButton'}
              type="button"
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
          <div>
            <input
              className={'inputButton'}
              type="button"
              onClick={() => navigate('/login')}
              value="Log in"
            />
            {/* Added else if condition for logged-in user to go to signup */}
            <input
              className={'inputButton'}
              type="button"
              onClick={() => navigate('/signup')}
              value="Sign Up"
            />
          </div>
        )}
      </div>

      {/* Additional content */}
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
  );
};

export default Home;
