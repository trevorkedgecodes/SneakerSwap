import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Home from './home'
import Login from './login'
import Signup from './Signup'
import Profile from './profile'
import './App.css'


function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [username, setUsername] = useState('')

  //Set base route to '/s24semesterproject-codingmuppets'
  //Set Home page route to "/"
  //login page route to "/login"
  //profile page route to "/profile"
  return (
    <div className="App">
      {/*  Root folder */}
      <BrowserRouter basename='/CSE442-542/2024-Spring/cse-442o/s24semesterproject-codingmuppets/'>
      {/* <BrowserRouter basename='/codingMuppets'> */}
        <Routes>
          <Route path="/" element={<Home username={username} loggedIn={loggedIn} setLoggedIn={setLoggedIn} />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/profile" element={<Profile setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/signup" element={<Signup setLoggedIn={setLoggedIn} setUsername={setUsername} />} />

        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App