import React, { useState, useEffect } from 'react';

function GlobalCollectionPage() {
  const [shoes, setShoes] = useState([]);

  useEffect(() => {
    // Fetch shoe data from backend API
    const fetchShoesData = async () => {
      try {

        const response = await fetch('/api/shoes');

        const response = await fetch(fetch("../cse-442o/api/searchCollection?search="+search));

        if (!response.ok) {
          throw new Error('Failed to fetch shoe data');
        }
        const data = await response.json();
        setShoes(data);
      } catch (error) {
        console.error('Error fetching shoe data:', error);
      }
    };

    fetchShoesData();

  }, []); // Empty dependency array ensures the effect runs only once on component mount
  }, []);

  return (
    <div>
      <h1>Global Collection Page</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {shoes.map(shoe => (
          <div key={shoe.id} style={{ width: '300px', margin: '10px', border: '1px solid #ccc', padding: '10px' }}>
            <img src={shoe.imageUrl} alt={shoe.name} style={{ width: '100%', marginBottom: '10px' }} />
            <h2>{shoe.name}</h2>
            <p>Description: {shoe.description}</p>
            <p>Material: {shoe.material}</p>
            <p>Price: ${shoe.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GlobalCollectionPage;
