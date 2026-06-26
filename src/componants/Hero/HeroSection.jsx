import React, { useState } from 'react';
import './HeroSection.css';
import backgroundImage from './images/OIP.webp';
import { BsFillCameraFill } from "react-icons/bs";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { SiLivechat } from "react-icons/si";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('wire connector');
  
  
  const popularSearches = [
    { term: 'knife', href: '/search?q=knife' },
    { term: 'butterfly knife', href: '/search?q=butterfly+knife' },
    { term: 'home hardware', href: '/search?q=home+hardware' },
    { term: 'pocket knife', href: '/search?q=pocket+knife' },
    { term: 'dragon knife', href: '/search?q=dragon+knife' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <section className="hero-section">
      {/* Background Image  */}
      <div className="hero-bg">
        <div className="hero-overlay"></div>
        <img 
          src={backgroundImage}
          alt="Professional team working together" 
          className="hero-image"
        />
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="hero-title-primary">GO SMART</span>
            <br />
            <span className="hero-title-secondary">SOURCING</span>
            <br />
            <span className="hero-subtitle">B2B Platform Made Easy</span>
          </h1>
        </div>

        {/* Search Form */}
        <form className="hero-search-form" onSubmit={handleSearch}>
          <div className="hero-search-wrapper">
            <div className="hero-search-input-group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wire connector, butterfly knife, home hardware, pocket knife, dragon knife..."
                className="hero-search-input"
              />
              <button type="submit" className="hero-search-btn">
                <span className="hero-search-text">Search</span>
                <BsFillCameraFill />
              </button>
            </div>
            
            {/* Popular Searches */}
            <div className="hero-popular-searches">
              <span className="hero-popular-label">Popular now:</span>
              {popularSearches.map((search, index) => (
                <a 
                  key={index} 
                  href={search.href} 
                  className="hero-popular-tag"
                  onClick={(e) => {
                    e.preventDefault();
                    setSearchQuery(search.term);
                  }}
                >
                  {search.term}
                </a>
              ))}
            </div>
          </div>
        </form>

        {/* Action Buttons */}
        <div className="hero-actions">
          <a href="/register" className="hero-join-btn">
            Join Free →
          </a>
          <div className="hero-floating-buttons">
  <button 
    className="hero-help-btn" 
    data-tooltip="Help Center"
    onClick={() => window.open('https://service.made-in-china.com', '_blank')}
  >
    <TfiHeadphoneAlt /> 
  </button>

  <button 
    className="hero-chat-btn" 
    data-tooltip="Live Chat"
    onClick={() => alert('Live chat opened!')} 
  >
    <SiLivechat />
  </button>
</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;