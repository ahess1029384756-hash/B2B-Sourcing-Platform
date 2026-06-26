import React, { useState } from 'react';
import './SuppliersSection.css';
import sup from "./image4/Supplier-Management-Tips.jpg"
import { FaTrashAlt } from "react-icons/fa";
import { IoIosCloseCircle } from "react-icons/io";
import { FaSearch } from "react-icons/fa";

const SuppliersSection = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter states
  const [businessType, setBusinessType] = useState('');
  const [tradeCapacity, setTradeCapacity] = useState('');
  const [annualRevenue, setAnnualRevenue] = useState('');
  const [certification, setCertification] = useState('');
  const [otherFilter, setOtherFilter] = useState('');

  const handleViewSuppliers = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (businessType) params.append('business', businessType);
    if (tradeCapacity) params.append('capacity', tradeCapacity);
    if (annualRevenue) params.append('revenue', annualRevenue);
    if (certification) params.append('cert', certification);
    
    window.location.href = `/suppliers?${params.toString()}`;
  };

  const clearAll = () => {
    setSearchQuery('');
    setBusinessType('');
    setTradeCapacity('');
    setAnnualRevenue('');
    setCertification('');
    setOtherFilter('');
  };

  return (
    <>
      <section className="suppliers-section">
        <div className="suppliers-bg-overlay"></div>
        <img 
          src={sup}
          alt="Professional sourcing team" 
          className="suppliers-bg-image"
        />

        <div className="suppliers-container">
          {/* Left Content */}
          <div className="suppliers-content">
            <h2 className="suppliers-title">
              Over 20,000 customized and<br />
              <span className="highlight">commercial suppliers</span>
            </h2>
            <p className="suppliers-subtitle">
              Fast access to a vast selection of suppliers with diverse capabilities.
            </p>

            <div className="suppliers-benefits">
              <div className="benefit-item">
                Source direct-from-factory, attractive in price and quality.
              </div>
              <div className="benefit-item">
                Effortlessly compare prices across multiple suppliers to maximize profits.
              </div>
            </div>
          </div>

          {/* Trigger Button */}
          <button 
            className="suppliers-trigger-btn"
            onClick={() => setIsPanelOpen(true)}
          >
            I'm looking for <FaSearch />
          </button>
        </div>
      </section>

      {/* Sliding Panel - Right Side */}
      {isPanelOpen && (
        <>
          <div className="panel-backdrop" onClick={() => setIsPanelOpen(false)}></div>
          
          <div className="suppliers-panel">
            <button 
              className="panel-close-btn"
              onClick={() => setIsPanelOpen(false)}
            >
              <IoIosCloseCircle />
            </button>

            <div className="panel-header">
              <h3>Find Suppliers</h3>
              <button className="clear-all-btn" onClick={clearAll}>
                <FaTrashAlt />
              </button>
            </div>

            {/* Main Search */}
            <div className="panel-search">
              <input
                type="text"
                placeholder="I'm looking for"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="panel-search-input"
              />
            </div>

            <div className="panel-filters">
              <p className="filters-title">
                Optional: add supplier qualifications
              </p>

              <div className="filter-group">
                <select 
                  value={businessType} 
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Business type </option>
                  <option>Manufacturer/Factory</option>
                  <option>Trading Company</option>
                  <option>Group Corporation</option>
                  <option>Individuals/SOHO</option>
                </select>
              </div>

              <div className="filter-row">
                <select 
                  value={tradeCapacity} 
                  onChange={(e) => setTradeCapacity(e.target.value)}
                  className="filter-select half"
                >
                  <option value="">Trade capacity</option>
                  <option>OEM</option>
                  <option>ODM</option>
                  <option>Own Brand</option>
                </select>

                <select 
                  value={annualRevenue} 
                  onChange={(e) => setAnnualRevenue(e.target.value)}
                  className="filter-select half"
                >
                  <option value="">Annual revenue</option>
                  <option>US$1 Million - US$2.5 Million</option>
                  <option>US$2.5 Million - US$5 Million</option>
                  <option>Above US$100 Million</option>
                </select>
              </div>

              <div className="filter-row">
                <select 
                  value={certification} 
                  onChange={(e) => setCertification(e.target.value)}
                  className="filter-select half"
                >
                  <option value="">Management certification</option>
                  <option>ISO 9001</option>
                  <option>ISO 14001</option>
                  <option>ISO 20000</option>
                  <option>BSCI</option>
                </select>

                <input
                  type="text"
                  placeholder="Other"
                  value={otherFilter}
                  onChange={(e) => setOtherFilter(e.target.value)}
                  className="filter-input half"
                />
              </div>
            </div>

            <button className="view-suppliers-btn" onClick={handleViewSuppliers}>
              View suppliers
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default SuppliersSection;