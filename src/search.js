import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'
import Navigation from './navigation';

const Search = (props) => {
  const location = useLocation();
    const username = location.state.username;

  return (
    <div className="mainContainer">
        <Navigation username={username} />

        <div className='titleContainer'>Welcome! </div>
            <div>This is the Search page.</div>

  </div>
  )
}

export default Search