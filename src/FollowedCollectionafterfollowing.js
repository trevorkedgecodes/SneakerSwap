import React, { useState, useEffect } from 'react';

const FollowedCollectionsPage = ({ userId }) => {
  const [followedCollections, setFollowedCollections] = useState([]);

  // Define the fetchFollowedCollections function
  const fetchFollowedCollections = async () => {
    try {
      // Replace 'YOUR_BACKEND_API_ENDPOINT' with the actual endpoint of your backend API
      const response = await fetch(`/followed-collections?followedUserId=${userId}`);
      if (response.ok) {
        const data = await response.json();
        setFollowedCollections(data);
      } else {
        console.error('Failed to fetch followed collections');
      }
    } catch (error) {
      console.error('Error fetching followed collections:', error);
    }
  };

  useEffect(() => {
    // Fetch followed collections from backend API when component mounts
    fetchFollowedCollections();
  }, [userId]); // Fetch collections whenever userId changes

  // Function to handle follow request
  const handleFollow = async (userId) => {
    try {
      const response = await fetch(`/follow?userId=${userId}`);
      if (response.ok) {
        // If follow request successful, fetch followed collections again to update UI
        fetchFollowedCollections();
      } else {
        console.error('Failed to follow user');
      }
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  return (
    <div>
      <h1>Followed Collections</h1>
      <div>
        {followedCollections.length === 0 ? (
          <p>No collections from followed users found</p>
        ) : (
          followedCollections.map((collection) => (
            <div key={collection.id}>
              {/* Display collection information here */}
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
            </div>
          ))
        )}
      </div>

      {/* Button to trigger follow request */}
      <button onClick={() => handleFollow(userId)}>Follow</button>
    </div>
  );
};

export default FollowedCollectionsPage;
