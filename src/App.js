import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './home'
import Login from './login'
import Profile from './profile'
import './App.css'
import { useEffect, useState } from 'react'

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
      <BrowserRouter basename='/codingMuppets'>
        <Routes>
          <Route path="/" element={<Home username={username} loggedIn={loggedIn} setLoggedIn={setLoggedIn} />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/profile" element={<Profile setLoggedIn={setLoggedIn} setUsername={setUsername} />} />
          <Route path="/Signup" element={<Signup setLoggedIn={setLoggedIn} setUsername={setUsername} />} />

        </Routes>
      </BrowserRouter>
    </div>

  )
}

export default App