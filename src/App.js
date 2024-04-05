import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './home';
import CollectionPage from './collectionpage'; // Adjust import path
import Login from './login';
import Profile from './profile';
import Signup from './Signup';
import './App.css';
import Globalcollectionpage from './globalcollectionpage'
import Followpage from './followpage'
import FollowedCollectionsPage from './FollowedCollectionafterfollowing';
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collectionpage" element={<CollectionPage />} /> {/* Adjust path */}
          <Route path="/login" element={<Login />} />
          <Route path="/globalcollectionpage" element={<Globalcollectionpage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/followpage" element={<Followpage />} />
          <Route path="/FollowedCollectionafterfollowing" element={<FollowedCollectionsPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
