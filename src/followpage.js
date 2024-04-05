import React, { useState } from 'react';

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSearch = async () => {
    try {
      const response = await fetch(`/search?q=${searchQuery}`);
      if (!response.ok) {
        throw new Error('Failed to fetch search results');
      }
      const data = await response.json();

      if (data.length === 0) {
        setErrorMessage('Sorry, it doesn\'t exist');
      } else {
        setSearchResults(data);
        setErrorMessage('');
      }
    } catch (error) {
      console.error('Error searching:', error);
    }
  };

  const handleFollow = async (userId) => {
    try {
      console.log('Following user with ID:', userId); // Log userId to check if it's correct
      const response = await fetch(`/follow?userId=${userId}`); // Use query parameters instead of request body
      if (!response.ok) {
        throw new Error('Failed to follow the person');
      }
      const responseData = await response.json(); // Parse response JSON
      console.log(`Followed person with ID: ${userId}`);
      console.log('Followed person\'s shoe collection:', responseData.collections); // Log followed person's shoe collection
      // Optionally, you can refresh the search results here
      handleSearch();
    } catch (error) {
      console.error('Error following person:', error);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search for something"
      />
      <button onClick={handleSearch}>Search</button>

      {errorMessage && <p>{errorMessage}</p>}

      <div>
        {searchResults.map((result) => (
          <div key={result.id}>
            <p>{result.name}</p>
            <button onClick={() => handleFollow(result.id)}>Follow</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchComponent;
