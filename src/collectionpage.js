import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CollectionPage = ({ loggedIn }) => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/collections');
        if (!response.ok) {
          throw new Error('Failed to fetch collections');
        }
        const data = await response.json();
        console.log('Collections:', data); // Log the collections data
        setCollections(data);
      } catch (error) {
        console.error('Error fetching collections:', error);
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
      {loggedIn && (
        <Link to="/additempage">
          <button>Add Item</button>
        </Link>
      )}

      <div className="collectionBoxes">
        {collections.map((collection, index) => (
          <div key={index} className="collectionBox">
            <h3>{collection.name}</h3>
            {collection.description && <p>{collection.description}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionPage;
