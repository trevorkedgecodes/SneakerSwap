import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CollectionPage = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    // Fetch data from your backend and update the collections state
    // Replace 'YOUR_BACKEND_API_ENDPOINT' with the actual endpoint
    const fetchData = async () => {
      try {
        const response = await fetch('/api/collections'); // Updated endpoint
        const data = await response.json();
        setCollections(data); // Assuming data is an array of collections
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <header>
        <h1>Collections</h1>
      </header>

      <Link to="/">
        <button>Go to Landing Page</button>
      </Link>
      <Link to="/additempage">
        <button>Add Item</button>
      </Link>

      <div>
        {/* Conditional rendering based on the availability of collections */}
        {collections.length > 0 ? (
          <ul>
            {collections.map((collection, index) => (
              <li key={index}>
                <Link to={`/collection/${collection.id}`}>{collection.name}</Link>
                {/* Assuming each collection has a unique id */}
              </li>
            ))}
          </ul>
        ) : (
          <p>No collections available.</p>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
