
import React, { useState } from 'react';
import './NewsAndTestimonialsSection.css';
import { MdSlowMotionVideo } from "react-icons/md";


import n1 from './imagenews/blog.webp';
import n2 from './imagenews/made-in-china.webp';
import n3 from './imagenews/blog (1).webp';
import n4 from './imagenews/blog (2).webp';
import n5 from './imagenews/20251128133159067.webp';


import thumb1 from './videos/buyer1-63b3951f.jpg';   
import thumb2 from './videos/buyer2-4326f847.jpg';
import thumb3 from './videos/buyer3-ec028181.jpg';


import video1 from './videos/WhatsApp Video 2025-12-16 at 11.57.56 PM.mp4';
import video2 from './videos/WhatsApp Video 2025-12-17 at 12.15.58 AM.mp4'; 
import video3 from './videos/WhatsApp Video 2025-12-17 at 12.15.44 AM.mp4';

const NewsAndTestimonialsSection = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

 
  const featuredNews = {
    title: 'Where to Discover Customized Services for Smart Home Electronics',
    date: 'Dec 15, 2025',
    excerpt: 'The article discusses the surge in electronics trends, emphasizing customization services that meet evolving consumer preferences in areas such as smart homes and wearables.',
    image: n1,
  };

  const smallNews = [
    { title: 'Global Top 10 Best Selling Modern Wardrobes: Meeting Style and...', date: 'Dec 13, 2025', image: n2 },
    { title: 'Types of Living Room Furniture: Understanding Each Piece’s...', date: 'Dec 12, 2025', image: n3 },
    { title: 'Future of Living Room Furniture Sets: A Comprehensive Guide to Meeting...', date: 'Dec 10, 2025', image: n4 },
    { title: 'Thriving in the Gaps: The "Playbook of...', date: 'Nov 16, 2025', image: n5 },
  ];

  
  const testimonials = [
    {
      name: 'Mr. Adrian',
      country: 'Guatemala',
      quote: 'My first pot of gold',
      text: 'Made-in-China.com helped Adrian start his gift customization business in Guatemala. China high-quality products have brought him a steady stream of orders and laid the foundation for expanding his business.',
      thumbnail: thumb1,
      videoSrc: video1,
    },
    {
      name: 'Mr. Rossano Marasala',
      country: 'Italy',
      quote: '3 Successful years of association with Made-in-China.com',
      text: 'Mr. Rossano, from Qatar\'s leading construction and material handling equipment company, Made-in-China.com has helped him source high-quality products and establish sources of goods for many long-term cooperative suppliers.',
      thumbnail: thumb2,
      videoSrc: video2,
    },
    {
      name: 'Mr. Christopher',
      country: 'USA',
      quote: 'Secured Trading Service makes the transaction more secure',
      text: 'Mr. Christopher from the USA emphasizes that Made-in-China.com not only saves the time and cost of sourcing, but also provides a safe and reliable transaction environment through the Secured Trading Service.',
      thumbnail: thumb3,
      videoSrc: video3,
    },
  ];

  const openVideo = (videoSrc) => {
    setSelectedVideo(videoSrc);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section className="news-testimonials-section">
      <div className="news-testimonials-container">

        {/* Latest News */}
        <div className="news-section">
          <h2 className="section-title">Latest news</h2>

          <div className="news-grid">
            <a href="/news/featured" className="featured-news">
              <img src={featuredNews.image} alt={featuredNews.title} className="featured-img" />
              <div className="featured-content">
                <h3 className="featured-title">{featuredNews.title}</h3>
                <p className="featured-excerpt">{featuredNews.excerpt}</p>
                <span className="news-date">{featuredNews.date}</span>
              </div>
            </a>

            <div className="small-news-grid">
              {smallNews.map((item, i) => (
                <a key={i} href={`/news/${i}`} className="small-news-item">
                  <img src={item.image} alt={item.title} className="small-news-img" />
                  <div className="small-news-content">
                    <h4 className="small-news-title">{item.title}</h4>
                    <span className="news-date">{item.date}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Buyer Voices  */}
        <div className="testimonials-section">
          <h2 className="section-title">Buyer voices</h2>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div 
                  className="video-wrapper"
                  onClick={() => openVideo(t.videoSrc)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={t.thumbnail} alt={t.name} className="testimonial-video" />
                 
                </div>

                <div className="testimonial-content">
                  <h4 className="testimonial-quote">"{t.quote}"</h4>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <strong>{t.name}</strong>
                    <span>{t.country}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <a href="https://activity.made-in-china.com/show/KQpAbPaOqnkY/PmAfCievgncs?pv_id=1jcki0o40578&faw_id=1jckkjmha441&bv_id=1jckkjmhdc78" className="read-more-btn">
            Read more →
          </a>
        </div>
      </div>

      {/* Fullscreen Video  */}
      {selectedVideo && (
        <div className="video-modal" onClick={closeVideo}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-close-btn" onClick={closeVideo}>
              ×
            </button>
            <video
              src={selectedVideo}
              controls
              autoPlay
              muted={false}
              className="modal-video"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default NewsAndTestimonialsSection;