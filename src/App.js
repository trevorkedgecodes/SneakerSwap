import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './home'
import Login from './login'
import Profile from './profile'
import Signup from './Signup'
import './App.css'
import { useEffect, useState } from 'react'
import "./home.js"
import "./Signup.js"

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);


  //Set base route to '/s24semesterproject-codingmuppets'
  //Set Home page route to "/"
  //login page route to "/login"
  //profile page route to "/profile"
  return (
    <div className="App">
      {/*  Root folder */}
      <BrowserRouter basename='/codingMuppets'>
        <Routes>
          <Route path="/" element={<Home username={username} loggedIn={loggedIn} setLoggedIn={setLoggedIn} />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/profile" element={<Profile setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/Signup" element={<Signup setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/collectionpage" element={<Signup setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/additempage" element={<Signup setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App