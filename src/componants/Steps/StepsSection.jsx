
import React, { useState, useRef, useEffect } from 'react';
import './StepsSection.css';
import gib from "./images6/bullseye-icon-vector-23618762.webp"
import gib2 from "./images6/OIP (2).webp"
import vid from "./video/WhatsApp Video 2025-12-10 at 1.19.25 PM.mp4"

const StepsSection = () => {
  const [hoveredStep, setHoveredStep] = useState(null);
  const videoRef = useRef(null);

  const steps = [
    {
      id: 1,
      title: 'Sourcing',
      icon: gib,
      shortDesc: 'Find products & reliable suppliers',
      fullDesc: 'Search millions of products from verified suppliers. Use keywords, categories, or post a buying request to get quotes fast.',
    },
    {
      id: 2,
      title: 'Verification',
      icon: gib2,
      shortDesc: 'Authoritative third-party verification of suppliers',
      fullDesc: 'All Audited Suppliers are verified by SGS, TÜV, or Bureau Veritas. Check audit reports, certifications, and company credentials.',
    },
    {
      id: 3,
      title: 'Negotiation',
      icon: gib2,
      shortDesc: 'Contact suppliers',
      details: [
        'Send inquiries by clicking the "Contact Now" button',
        'Chat with suppliers in real time via TradeMessenger',
        'Receive and manage quotations in your virtual office',
      ],
    },
    {
      id: 4,
      title: 'Ordering',
      icon: gib2,
      shortDesc: 'Place orders online',
      fullDesc: 'Use Secured Trading Service for safe payments. Track orders, manage logistics, and get after-sales support.',
    },
  ];

  
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="steps-section">
      <div className="steps-container">
        <h2 className="steps-title">4 Steps to start your business journey</h2>

        <div className="steps-content">
          {/* Left */}
          <div className="steps-list">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`step-item ${hoveredStep === step.id ? 'active' : ''}`}
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div className="step-circle">
                  <img src={step.icon} alt={step.title} className="step-icon" />
                </div>

                <div className="step-info">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-short-desc">{step.shortDesc}</p>

                  
                  <div className="step-expanded">
                    {step.details ? (
                      <ol className="negotiation-list">
                        {step.details.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="step-full-desc">{step.fullDesc}</p>
                    )}
                  </div>
                </div>

                {/* Connecting Line */}
                {step.id < 4 && <div className="step-line"></div>}
              </div>
            ))}
          </div>

          {/* Right */}
          <div className="steps-video-wrapper">
            <video
              ref={videoRef}
              className="steps-video"
              src={vid}
              poster="/steps/video-poster.jpg"
             
              muted
              loop
              playsInline
            />
          </div>
        </div>

        <a href="/faqs" className="faqs-btn">
          More FAQs
        </a>
      </div>
    </section>
  );
};

export default StepsSection;