import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './FeaturesSection.css';
import electricimg from "./images2/Electric-Saw.webp"
import sewing from "./images2/Sewing-Machine.webp"
import tool from "./images2/Machine-Tools-Accessories.webp"
import laser from "./images2/Laser-Marking-Machine.webp"
import grain from "./images2/Grain-Processing-Machinery.webp"
import cnc from "./images2/CNC-Machine-Tools.webp"
import embro from "./images2/Embroidery-Machine.webp"
import cat from "./images2/CAT-PROD-IMAGE.webp"

const FeaturesSection = () => {
 
  const stats = [
    { number: '99 million+', label: 'products', color: '#ff5000' },
    { number: '2.4 million+', label: 'suppliers', color: '#ff5000' },
    { number: '4,500+', label: 'product categories', color: '#ff5000' },
    { number: '220+', label: 'countries and regions', color: '#ff5000' }
  ];

  const categories = [
    { name: 'Embroidery Machine', img: embro },
    { name: 'Excavator', img: cat },
    { name: 'Electric Saw', img: electricimg },
    { name: 'Sewing Machine', img: sewing },
    { name: 'Machine Tools Accessories', img: tool },
    { name: 'Laser Marking Machine', img: laser },
    { name: 'Grain Processing Machine', img: grain },
    { name: 'CNC Machine Tools', img: cnc },
   
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {/* Top Text  */}
        <div className="features-header">
          <h2 className="features-title">
            Discover a vast array of offerings tailored to<br />
            <span className="features-title-bold">your business needs</span>
          </h2>

          <div className="features-stats">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item">
                <div className="stat-number" style={{ color: stat.color }}>
                  {stat.number}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/*  Category Slider */}
        <div className="features-slider-wrapper">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            breakpoints={{
              480: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
              1280: { slidesPerView: 6 },
              1536: { slidesPerView: 7 },
              
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false ,pauseOnMouseEnter : true }}
            className="features-swiper"
          >
            {categories.map((cat, index) => (
              <SwiperSlide key={index}>
                <a href={`/category/${cat.name.toLowerCase().replace(/ /g, '-')}`} className="category-card">
                  <div className="category-image-wrapper">
                    <img 
                      src={cat.img} 
                      alt={cat.name}
                      className="category-image"
                      onError={(e) => {
                        e.target.src = '/categories/placeholder.png'; 
                      }}
                    />
                  </div>
                  <p className="category-name">{cat.name}</p>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          {/*  Arrows */}
          <div className="swiper-button-prev-custom"></div>
          <div className="swiper-button-next-custom"></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;