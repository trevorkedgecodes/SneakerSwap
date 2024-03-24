import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'
import Navigation from './navigation';

const Collection = (props) => {
    const location = useLocation();
    const username = location.state.username;

    const navigate = useNavigate()
    const addButton = (buttonType) => {
        navigate('/add', { state: { username: username } });
    }

  return (
    <div className="mainContainer">
        <Navigation username={username} />

        {/* Add button */}
        <div className={'funContainer'}>
            <input
            className={'inputButton'}
            type="ClickButton"
            onClick={() => addButton('add')}
            value="Add Item"
        />
        </div>

        <div className='titleContainer'>Welcome! </div>
            <div>This is the Collection page.</div>

        </div>
  )
}

export default Collection