
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './RecommendedSection.css';


import placeholderLogo from './images5/Foshan-Aqua-Gallery-Company-Limited.webp';
import placeholderProduct from './images5/Foshan-Home-Builder-Co-Ltd-.webp';


import logo1 from './images5/Foshan-Aqua-Gallery-Company-Limited.webp';
import logo2 from './images5/GUANGDONG-DONGJI-INTELLIGENT-DEVICE-CO-LTD-.webp';
import logo3 from './images5/Guangzhou-Xiya-Building-Material-Co-Ltd-.webp';
import logo4 from './images5/Foshan-Aqua-Gallery-Company-Limited.webp';
import logo5 from './images5/Foshan-Home-Builder-Co-Ltd-.webp';
import logo6 from './images5/Heavybao-Commercial-Kitchenware-Co-Ltd-.webp';


import prod1_1 from './images5/High-End-Italian-Cusine-Luxury-Painting-Laminate-White-Full-Modern-Kitchen-Cabinet-Flat-Pack.webp';
import prod1_2 from './images5/Linear-Style-George-Standard-Export-Packing-Kitchen-Furniture-Solid-Wood-Kitchen-Cabinets.webp';
import prod1_3 from './images5/Zhejiang-Jindi-Door-Co-Ltd-.webp';

import prod2_1 from './images5/Sanyang-Professional-Design-Kitchen-Furniture-Modern-Modular-Custom-Matt-Lacquer-Finish-Handleless-Fast-Delivery-Furniture-Kitchen-Cabinets.webp';
import prod2_2 from './images5/AIS-Australia-Philippines-Canada-Modular-Wood-Kitchen-Furniture-Modern-Design-Home-Custom-White-Melamine-Kitchen-Cabinet-with-Countertop-for-Villa-From-China (1).webp';
import prod2_3 from './images5/Zhejiang-Jindi-Door-Co-Ltd-.webp';

import prod3_1 from './images5/Linear-Style-George-Standard-Export-Packing-Kitchen-Furniture-Solid-Wood-Kitchen-Cabinets.webp';
import prod3_2 from './images5/Zhejiang-Jindi-Door-Co-Ltd-.webp';
import prod3_3 from './images5/Sanyang-Professional-Design-Kitchen-Furniture-Modern-Modular-Custom-Matt-Lacquer-Finish-Handleless-Fast-Delivery-Furniture-Kitchen-Cabinets.webp';


const RecommendedSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All', color: '#ff5000' },
    { id: 'in-stock', label: 'In-stock Capacity' },
    { id: 'traceability', label: 'Raw-Materials Traceability' },
    { id: 'repeat', label: 'Repeat Buyers Choice' },
    { id: 'inspection', label: 'Finished Product Inspection' },
    { id: 'overseas', label: 'Overseas Services' },
    { id: 'quality', label: 'Quality Control' },
  ];

  
  const allSuppliers = [
    {
      id: 1,
      name: 'Shouguang Zenong Greenhouse Co., Ltd.',
      shortName: 'Shouguang Zenong Greenhouse...',
      type: 'Manufacturer/Factory & Trading Company',
      audited: true,
      logo: logo1,
      products: [
        { img: prod1_1, price: 'US$90.00' },
        { img: prod1_2, price: 'US$30.00' },
        { img: prod1_3, price: 'US$118.00' },
      ],
    },
    {
      id: 2,
      name: 'CHANGZHOU JLON COMPOSITE CO., LTD.',
      shortName: 'CHANGZHOU JLON COMPOSITE...',
      type: 'Manufacturer/Factory',
      audited: true,
      logo: logo2,
      products: [
        { img: prod2_1, price: 'US$15.00' },
        { img: prod2_2, price: 'US$30.00' },
        { img: prod2_3, price: 'US$19.00' },
      ],
    },
    {
      id: 3,
      name: 'DENAIR ENERGY EQUIPMENT CO., LTD.',
      shortName: 'DENAIR ENERGY EQUIPMENT...',
      type: 'Manufacturer/Factory',
      audited: true,
      leading: true,
      logo: logo3,
      products: [
        { img: prod3_1, price: 'US$3,000.00' },
        { img: prod3_2, price: 'US$3,000.00' },
        { img: prod3_3, price: 'US$3,000.00' },
      ],
    },
    
    {
      id: 1,
      name: 'Shouguang Zenong Greenhouse Co., Ltd.',
      shortName: 'Shouguang Zenong Greenhouse...',
      type: 'Manufacturer/Factory & Trading Company',
      audited: true,
      logo: logo1,
      products: [
        { img: prod1_1, price: 'US$90.00' },
        { img: prod1_2, price: 'US$30.00' },
        { img: prod1_3, price: 'US$118.00' },
      ],
    },
    {
      id: 2,
      name: 'CHANGZHOU JLON COMPOSITE CO., LTD.',
      shortName: 'CHANGZHOU JLON COMPOSITE...',
      type: 'Manufacturer/Factory',
      audited: true,
      logo: logo2,
      products: [
        { img: prod2_1, price: 'US$15.00' },
        { img: prod2_2, price: 'US$30.00' },
        { img: prod2_3, price: 'US$19.00' },
      ],
    },
    {
      id: 3,
      name: 'DENAIR ENERGY EQUIPMENT CO., LTD.',
      shortName: 'DENAIR ENERGY EQUIPMENT...',
      type: 'Manufacturer/Factory',
      audited: true,
      leading: true,
      logo: logo3,
      products: [
        { img: prod3_1, price: 'US$3,000.00' },
        { img: prod3_2, price: 'US$3,000.00' },
        { img: prod3_3, price: 'US$3,000.00' },
      ],
    },
   
  ];

  
  const categorySuppliers = {
    'in-stock': [
      { id: 101, name: 'FastShip Electronics', type: 'Trading Company', logo: placeholderLogo, products: Array(3).fill({ img: placeholderProduct, price: 'US$99.00' }) },
      { id: 102, name: 'ReadyStock Hardware', type: 'Manufacturer', logo: placeholderLogo, products: Array(3).fill({ img: placeholderProduct, price: 'US$149.00' }) },
      { id: 103, name: 'QuickShip Tools', type: 'Factory', logo: placeholderLogo, products: Array(3).fill({ img: placeholderProduct, price: 'US$299.00' }) },
    ],
    
    traceability: [],
    repeat: [],
    inspection: [],
    overseas: [],
    quality: [],
  };

  const currentSuppliers = activeTab === 'all' ? allSuppliers : categorySuppliers[activeTab] || allSuppliers.slice(0, 3);

  return (
    <section className="recommended-section">
      <div className="recommended-container">
        <h2 className="recommended-title">Recommended for your business</h2>

        <div className="recommended-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              style={{
                backgroundColor: activeTab === tab.id ? '#ff5000' : 'transparent',
                color: activeTab === tab.id ? 'white' : '#ccc',
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="recommended-swiper-wrapper">
          <Swiper
            key={activeTab}
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1.2}
            navigation={{ nextEl: '.rec-next', prevEl: '.rec-prev' }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2.5 },
              1280: { slidesPerView: 3 },
            }}
            className="recommended-swiper"
          >
            {currentSuppliers.map((supplier) => (
              <SwiperSlide key={supplier.id}>
                <div className="supplier-card">
                  <div className="supplier-header">
                    <div className="supplier-logo-wrapper">
                      <img src={supplier.logo} alt="logo" className="supplier-logo" />
                    </div>
                    <div className="supplier-info">
                      <h4 className="supplier-name">{supplier.shortName || supplier.name}</h4>
                      <div className="supplier-badges">
                        {supplier.audited && <span className="badge audited">Audited Supplier</span>}
                        {supplier.leading && <span className="badge leading">LeadingFactory</span>}
                      </div>
                      <span className="supplier-type">{supplier.type}</span>
                    </div>
                  </div>

                  <div className="products-grid">
                    {supplier.products.map((prod, i) => (
                      <div key={i} className="product-item">
                        <img src={prod.img} alt="product" className="product-img" />
                        <p className="product-price">{prod.price}</p>
                      </div>
                    ))}
                   
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="rec-prev">←</button>
          <button className="rec-next">→</button>
        </div>
      </div>
    </section>
  );
};

export default RecommendedSection;