import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

const CollectionIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="feather feather-archive"
  >
    <path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4" />
  </svg>
);

const Home = () => {
  const navigate = useNavigate();

  const onCollectionClick = () => {
    navigate('/collectionpage');
  };

  return (
    <div className="mainContainer">
      <div className="titleContainer">
        <div>Welcome!</div>
      </div>
      <div>This is the landing page.</div>

      <div className="buttonContainer">
        <Button
          className="inputButton"
          variant="primary"
          onClick={onCollectionClick}
        >
          <CollectionIcon /> {/* Collection icon */}
        </Button>
        <Button
          className="inputButton"
          variant="primary"
          onClick={() => navigate('/profile')}
        >
          Profile
        </Button>
        <Button
          className="inputButton"
          variant="primary"
          onClick={() => navigate('/login')}
        >
          Log in
        </Button>
        <Button
          className="inputButton"
          variant="primary"
          onClick={() => navigate('/signup')}
        >
          Sign Up
        </Button>
      </div>
    </div>
  );
};

export default Home;
