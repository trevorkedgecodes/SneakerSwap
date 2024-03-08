import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'


function Profile(props) {
  const { username } = props
  const navigate = useNavigate()

  const [userInfo, setUserInfo] = useState({
    id: '',
    username: '',
    email: '',
    age: '',
    name: ''
  });
  const [editing, setEditing] = useState(false);
  const [newUserInfo, setNewUserInfo] = useState({
    email: '',
    age: '',
    name: ''
  });

  useEffect(() => {
    fetchUserInfo(username);
  }, [username]);

  // Button function
  const onButtonClick = () => {
    navigate("/")
  }


  const fetchUserInfo = async (username) => {
    try {
      const response = await fetch('../api/getAccountInfo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username }) 
      });

      if (response.ok) {
        const userData = await response.json();
        setUserInfo(userData);
        setNewUserInfo({
          email: userInfo.email,
          age: userInfo.age,
          name: userInfo.name
        });
      } else {
        console.error('Failed to fetch user info');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEditClick = () => {
    setEditing(true);
    setNewUserInfo({
      email: userInfo.email,
      age: userInfo.age,
      name: userInfo.name
    });
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setNewUserInfo({
      email: userInfo.email,
      age: userInfo.age,
      name: userInfo.name
    });
  };

  const handleSaveEdit = async () => {
    try {
      const response = await fetch('../api/setAccountInfo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username, 
          email: newUserInfo.email,
          age: newUserInfo.age,
          name: newUserInfo.name
        })
      });

      if (response.ok) {
        setUserInfo({
          ...userInfo,
          email: newUserInfo.email,
          age: newUserInfo.age,
          name: newUserInfo.name
        });
        setEditing(false);
      } else {
        console.error('Failed to update user info');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUserInfo({
      ...newUserInfo,
      [name]: value
    });
  };

  return (
    
    <div className={"mainContainer"}>

<div className={'loggedinButtonContainer'}>
      <input
        className={'inputButton'}
        type="button"
        onClick={onButtonClick}
        value="Home"
      />
    </div>

        <div className={"titleContainer"}>
            <div>Profile</div>
        </div>
        <br />
        <div className={"inputContainer"}>
          ID: {userInfo.id}
        </div>
        <br />
        <div className={"inputContainer"}>
          Username: {userInfo.username}
        </div>
        <br />
        <div>
          Email: {editing ? <input
                className={"inputBox"}
                name="email"
                type="text"
                value={newUserInfo.email}
                onChange={handleChange}
                /> : userInfo.email}
        </div>
        <br />
        <div>
          age: {editing ? <input
                className={"inputBox"}
                name="age"
                type="text"
                value={newUserInfo.age}
                onChange={handleChange}
                /> : userInfo.age}
        </div>
        <br />
        <div>
          Name: {editing ? <input
                className={"inputBox"}
                name="name"
                type="text"
                value={newUserInfo.name}
                onChange={handleChange}
                /> : userInfo.name}
        </div>
        <br />
        {editing ? (
          <div>
            <input
              className={"inputButton"}
              type="button"
              onClick={handleSaveEdit}
              value={"Save"} />
            <input
              className={"inputButton"}
              type="button"
              onClick={handleCancelEdit}
              value={"Cancel"} />
          </div>
        ) : (
          <div>
            <input
              className={"inputButton"}
              type="button"
              onClick={handleEditClick}
              value={"Edit"} />
          </div>
        )}
    </div>
  );
}

export default Profile;
