// src/components/CollectionPage.js
import React, { useState, useEffect } from 'react';
import Home from './home';

const CollectionPage = ({ goToAddItem }) => {
  const [collection, setCollection] = useState([]);
  const [showHome, setShowHome] = useState(true);

  useEffect(() => {
    // Fetch data from your backend and update the collection state
    // For simplicity, let's assume the backend returns an array of items
    const fetchData = async () => {
      try {
        const response = await fetch('YOUR_BACKEND_API_ENDPOINT');
        const data = await response.json();
        setCollection(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const goBack = () => {
    setShowHome(true);  // Show the Home component for navigation back to landing page
  };

  return (
    <div>
      <header>
        <h1>Collection Page</h1>
      </header>
      {showHome ? (
        <Home />
      ) : (
        <>
          <button onClick={() => setShowHome(true)}>Go back to Landing Page</button>
          <button onClick={goToAddItem}>Add Item</button>
          <div>
            {/* Display your collection data here */}
            {collection.length === 0 ? (
              <p>No items in the collection.</p>
            ) : (
              <ul>
                {collection.map((item) => (
                  <li key={item.id}>
                    <p>{item.name}</p>
                    {/* Add more details as needed */}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CollectionPage;
