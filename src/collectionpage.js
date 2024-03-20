import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CollectionPage = () => {
  const [collections, setCollections] = useState(null); // Initialize as null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/collections');
        if (!response.ok) {
          throw new Error('Failed to fetch collections');
        }
        const data = await response.json();
        setCollections(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (collections === null) { // Handle null state
    return null; // Return null until collections are fetched
  }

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
      

      <div className="collection-container">
        {collections.length > 0 ? (
          collections.map((collection, index) => (
            <div className="collection-box" key={index}>
              <h3>{collection.name}</h3>
              <p>{collection.description}</p>
            </div>
          ))
        ) : (
          <div className="collection-box empty">
            <p>No collections available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
