import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CollectionPage = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/getCollections');
        if (!response.ok) {
          throw new Error('Failed to fetch collections');
        }
        const data = await response.json();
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
      <Link to="/additempage">
        <button>Add Item</button>
      </Link>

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
