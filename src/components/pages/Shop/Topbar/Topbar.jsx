import React, { useState } from 'react';
import './Topbar.css';
import LogoImg from '../../../../assets/1.webp'
const TopNav = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery, 'in category:', category);
    // Add actual search logic here
  };

  return (
    <div className="top-nav">
      <div className="logo">
     <img src={LogoImg} alt=""  className='logoimg'/>
      </div>

      <div className="search-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Rings">Rings</option>
          <option value="Necklaces">Necklaces</option>
          <option value="Earrings">Earrings</option>
        </select>
        <input
          type="text"
          placeholder="Enter your search key ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={handleSearch}>🔍</button>
      </div>
    </div>
  );
};

export default TopNav;
