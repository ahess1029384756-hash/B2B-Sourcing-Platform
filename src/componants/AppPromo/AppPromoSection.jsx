
import React from 'react';
import './AppPromoSection.css';
import imap from './imageapp/Screenshot 2025-12-17 004806.png'
import imap2 from './imageapp/Screenshot 2025-12-17 005552.png'
import { FaApple } from "react-icons/fa";
import { FaGooglePlay } from "react-icons/fa";
const AppPromoSection = () => {
  return (
    <section className="app-promo-section">
      <div className="app-promo-container">
        {/* Left */}
        <div className="phone-mockup-wrapper">
          <img 
            src={imap}
            alt="Made-in-China Mobile App" 
            className="phone-mockup"
          />
        </div>

        {/* Right */}
        <div className="promo-content">
          <h2 className="promo-title">Go smart sourcing anytime anywhere</h2>
          <p className="promo-subtitle">Get the app, get ahead</p>

          <div className="promo-actions">
            {/* QR Code */}
            <div className="qr-code">
              <img src={imap2} alt="Scan to download" />
            </div>

            {/* Download Buttons */}
            <div className="download-buttons">
              <a href="https://apps.apple.com/us/app/made-in-china-b2b-trade-app/id554038220" className="download-btn apple">
                <span className="icon"><FaApple /></span>
                <div className="text">
                  <span>Download on the</span>
                  <strong>App Store</strong>
                </div>
              </a>

              <a href="https://play.google.com/store/apps/details?id=com.madeinchina.b2b.trade&hl=en?referrer=utm_source%3Dmic%26utm_medium%3Dgoogle_play%26utm_campaign%3D-1&pv_id=1jckkn7ml14d&faw_id=1jckkn80sc5b&bv_id=1jckm94kmea5" className="download-btn google">
                <span className="icon"><FaGooglePlay /></span>
                <div className="text">
                  <span>GET IT ON</span>
                  <strong>Google Play</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPromoSection;