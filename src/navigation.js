import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navigation({ username }) {
  const navigate = useNavigate();

  const onButtonClick = (buttonType) => {
    
      if (buttonType === 'search') {
        navigate('/search', { state: { username: username } });
      } else if (buttonType === 'collection') {
        navigate('/collection', { state: { username: username } });
      } else if (buttonType === 'profile') {
        navigate('/profile', { state: { username: username } });
      }else if (buttonType === 'home') {
        navigate('/', { state: { username: username } });
      }
      
  };

  return (
    <div className={'navContainer'}>
      <input
        className={'inputButton'}
        type="button"
        onClick={() => onButtonClick('home')}
        value="Home"
      />
      <input
        className={'inputButton'}
        type="button"
        onClick={() => onButtonClick('search')}
        value="Search"
      />
      <input
        className={'inputButton'}
        type="button"
        onClick={() => onButtonClick('collection')}
        value="Collection"
      />
      <input
        className={'inputButton'}
        type="button"
        onClick={() => onButtonClick('profile')}
        value="Profile"
      />
    </div>
  );
}

export default Navigation;