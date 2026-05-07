import React from 'react';

const SearchForm = () => {
  return (
    <div className="search-form">
      <label>Search Hotels:
        <input type="text" placeholder="Enter destination" />
      </label>
      <button>Search</button>
    </div>
  );
};

export default SearchForm;