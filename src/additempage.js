// src/components/AddItemPage.js
import React, { useState } from 'react';

const AddItemPage = ({ goBack }) => {
  const [newItem, setNewItem] = useState({
    title: '',
    material: '',
    image: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewItem((prevItem) => ({
      ...prevItem,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add logic to send the newItem data to your backend for storage

    // For now, let's log the newItem data to the console
    console.log('New Item:', newItem);

    // Optionally, you can reset the form or navigate back to the collection page
    // Reset form:
    setNewItem({
      title: '',
      material: '',
      image: '',
    });
    // Or navigate back to collection page:
    // goBack();
  };

  return (
    <div>
      <header>
        <h1>Add Item Page</h1>
      </header>
      <button onClick={goBack}>Go back to Collection Page</button>
      <form onSubmit={handleSubmit}>
        <label>
          Title:
          <input
            type="text"
            name="title"
            value={newItem.title}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Material:
          <input
            type="text"
            name="material"
            value={newItem.material}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Image URL:
          <input
            type="url"
            name="image"
            value={newItem.image}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
};

export default AddItemPage;
