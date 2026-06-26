
import React from 'react';
import './Footer.css';
import { FaHandPointUp } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import f1 from './footimage/pngtree-gold-best-award-medal-with-blue-ribbon-png-image_9015057.png'
import f2 from './footimage/channels4_profile.jpg'
import f3 from './footimage/OIP.webp'
import f4 from './footimage/R.jpg'
import f5 from './footimage/app-store-logo.png'
import f6 from './footimage/OIP (1).webp'
import { FaFacebook ,FaTwitter, FaInstagram , FaYoutube , FaPinterest, FaLinkedin   } from "react-icons/fa6";
import { BsChatFill } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-container">
          {/* Column 1 */}
          <div className="footer-column">
            <h4>Discover Products & Suppliers</h4>
            <ul>
              <li><a href="/industry-sites">Industry Sites</a></li>
              <li><a href="/regional-channels">Regional Channels</a></li>
              <li><a href="/special-channel">Special Channel</a></li>
              <li><a href="/custom-products">Custom Products</a></li>
              <li><a href="/video-show">Video Show</a></li>
              <li><a href="/secured-trading">Secured Trading Service</a></li>
              <li><a href="/business-guide">Business Guide</a></li>
            </ul>
            <h4>Featured Service</h4>
            <ul>
              <li><a href="/star-buyer">Star Buyer</a></li>
              <li><a href="/trade-resources">Trade Resources</a></li>
              <li><a href="/logistics-partners">Logistics Partners</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="footer-column">
            <h4>About Us</h4>
            <ul>
              <li><a href="/about">About Made-in-China.com</a></li>
              <li><a href="/site-map">Site Map</a></li>
              <li><a href="/trademark">Trademark</a></li>
              <li><a href="/friendly-links">Friendly Links</a></li>
            </ul>
            <h4>Help</h4>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/submit-complaint">Submit a Complaint</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-column">
            <h4>Language Options</h4>
            <ul className="language-list">
              <li><a href="#">Español</a></li>
              <li><a href="#">Português</a></li>
              <li><a href="#">Français</a></li>
              <li><a href="#">Русский язык</a></li>
              <li><a href="#">Italiano</a></li>
              <li><a href="#">Deutsch</a></li>
              <li><a href="#">Nederlands</a></li>
              <li><a href="#">العربية</a></li>
              <li><a href="#">한국어</a></li>
              <li><a href="#">日本語</a></li>
              <li><a href="#">हिन्दी</a></li>
              <li><a href="#">ภาษาไทย</a></li>
              <li><a href="#">Türkçe</a></li>
              <li><a href="#">Tiếng Việt</a></li>
              <li><a href="#">Bahasa Indonesia</a></li>
            </ul>
          </div>

          {/* Column 4*/}
          <div className="footer-column partners">
            <h4>Product Alert</h4>
            <div className="product-alert">
              <input type="email" placeholder="Enter email" />
              <button>Subscribe</button>
            </div>

            <h4>Co-brands</h4>
            <div className="co-brands">
              <div className='con-co-img'>
              <img src={f1} alt="Medal Awards" />
              <img src={f2} alt="inQbrands" />
              <img src={f3} alt="CROV" />
              <img src={f4} alt="Dabba" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="app-download">
            <span>Free App:</span>
            <a href="https://apps.apple.com" className="app-store">
              <img src={f5} alt="App Store" />
            </a>
            <a href="https://play.google.com" className="google-play">
              <img src={f6} alt="Google Play" />
            </a>
          </div>

          <div className="trademessenger">
            <span>TradeMessenger:</span>
            <a href="#"> <BsChatFill /> </a>
          </div>

          <div className="social-links">
            <span>Follow Us:</span>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /> </a>
            <a href="#">< FaYoutube /></a>
            <a href="#">< FaPinterest/></a>
            <a href="#">< FaLinkedin/></a>
          </div>
        </div>

        <div className="footer-links">
          <a href="#">Hot Products</a> | 
          <a href="#">China Products</a> | 
          <a href="#">China Manufacturers/Suppliers</a> | 
          <a href="#">Wholesale Products</a> | 
          <a href="#">Wholesale Price</a> | 
          <a href="#">Continent Channel</a> | 
          <a href="#">Product Index</a> | 
          <a href="#">Insights</a>
        </div>

        <div className="footer-focus">
          Focus Technology | 
          <a href="#">Made-in-China.com</a> | 
          <a href="#">cn.Made-in-China.com</a> | 
          <a href="#">ch.Made-in-China.com</a>
        </div>

        <div className="copyright">
          Copyright © 1998-2025 Focus Technology Co., Ltd. All Rights Reserved. | 
          <a href="#">User Agreement</a> | 
          <a href="#">Declaration</a> | 
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      <button 
        className="back-to-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <FaHandPointUp />
      </button>

    </footer>
  );
};

export default Footer;