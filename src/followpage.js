import React, { useState } from 'react';

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [followedCollections, setFollowedCollections] = useState([]);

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

  const handleFollow = async (userId, userName) => {
    try {
      console.log('Following user with ID:', userId);
      const response = await fetch(`/follow?userId=${userId}`);
      if (!response.ok) {
        throw new Error('Failed to follow the person');
      }
      const responseData = await response.json();
      console.log(`Followed person with ID: ${userId}`);
      console.log('Followed person\'s shoe collection:', responseData.shoeCollection); // Access shoe collection from responseData
      setFollowedCollections((prevCollections) => [...prevCollections, { userId, userName, collections: responseData.shoeCollection }]);
      handleSearch(); // Optionally, you can refresh the search results here
    } catch (error) {
      console.error('Error following person:', error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex' }}>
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
                <button onClick={() => handleFollow(result.id, result.name)}>Follow</button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginLeft: '20px' }}>
          <h2>Followed Collections</h2>
          {followedCollections.map((collection) => (
            <div key={collection.userId}>
              <h3>{collection.userName}</h3>
              <ul>
                {collection.collections.map((item) => (
                  <li key={item.id}>{item}</li> 
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchComponent;
