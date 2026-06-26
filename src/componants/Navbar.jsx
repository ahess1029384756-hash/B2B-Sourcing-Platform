import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import { auth , db} from '../firebase'; // ← تأكد من أن المسار صحيح
import {
  Typography,
  Button,
} from '@mui/material';
import { GiBullseye } from "react-icons/gi";
import { FaMobileScreen } from "react-icons/fa6";
import { TbLetterM } from "react-icons/tb";
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // حالة المستخدم الحقيقية
  const [currentUser, setCurrentUser] = useState(null);
  const [currentUserFirstName, setCurrentUserFirstName] = useState('');

  // الاستماع لتغييرات حالة المصادقة
useEffect(() => {
  console.log('Navbar: Starting auth listener');

  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    console.log('Navbar: Auth state changed →', user ? 'Logged in' : 'Logged out', user?.uid || 'no uid');

    setCurrentUser(user);

    if (user) {
      console.log('Navbar: User logged in → attempting Firestore read...');
      try {
        console.log('Navbar: Preparing doc reference for uid:', user.uid);
        const userRef = doc(db, 'users', user.uid);

        console.log('Navbar: Calling getDoc...');

        // Add timeout protection (10 seconds max)
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Firestore read timeout')), 100)
        );

        const userSnap = await Promise.race([getDoc(userRef), timeoutPromise]);

        console.log('Navbar: getDoc completed → exists?', userSnap.exists());

        if (userSnap.exists()) {
          const data = userSnap.data();
          const name = data.firstName || data.name || 'User';
          console.log('Navbar: Success! firstName from Firestore:', name);
          setCurrentUserFirstName(name);
        } else {
          console.log('Navbar: No document found → using displayName fallback');
          const fallback = user.displayName?.split(' ')[0] || 'User';
          console.log('Navbar: Fallback name:', fallback);
          setCurrentUserFirstName(fallback);
        }
      } catch (err) {
        console.error('Navbar: Firestore read FAILED:', {
          code: err.code,
          message: err.message,
          fullError: err
        });
        // Fallback even on error
        const fallback = user.displayName?.split(' ')[0] || 'User';
        setCurrentUserFirstName(fallback);
      }
    } else {
      console.log('Navbar: No user → clearing name');
      setCurrentUserFirstName('');
    }
  });

  return () => {
    console.log('Navbar: Cleaning up auth listener');
    unsubscribe();
  };
}, []);
  const handleSignInClick = () => {
    setActiveDropdown(null);
    navigate('/login');
  };

  const handleJoinFreeClick = () => {
    setActiveDropdown(null);
    navigate('/register');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setActiveDropdown(null);
      setMobileMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error("خطأ في تسجيل الخروج:", error);
    }
  };

  const allCategories = [
    'Manufacturing & Processing Machinery', 'Cellphone & Accessories', 'Digital Devices',
    'Industrial Equipment & Components', 'Electrical & Electronics', 'Construction & Decoration',
    'Light Industry & Daily Use', 'Auto, Motorcycle Parts & Accessories', 'Apparel & Accessories',
    'LED Interior Lighting', 'LED Professional Lighting', 'LED Outdoor Lighting',
    'Professional Lighting', 'Lighting Decoration', 'Sporting Goods & Recreation',
    'Cycles & Parts', 'Jewelry & Accessories', 'Massagers', 'Printing Machinery & Materials',
    'Network Hardware & Parts', 'Paint & Pigment', 'Inorganic Chemicals', 'Hand Tools',
    'Fashion Bags', 'Chairs & Tables', 'Cabinets & Beds', 'Solar & Renewable Energy',
    'Nonmetallic Products', 'Surveillance & Access Control', 'Home Textile',
    'Test & Analysis Instruments', 'Optical & Lab Instruments', 'Stationery',
    'Vegetables & Fruits', 'Food & Beverage', 'Additives & Extracts', 'Inflatable',
    'Commercial Service', 'Other Services'
  ];

  const buyerCenterOptions = ['Secured Trading Service', 'Leading Factory', 'Selected Supplier'];
  const eventsOptions = ['SMART EXPO', 'Secured Trading Service', 'Leading Factory', 'Selected Supplier',
    'SECON & eGISEC 2026', 'IWF SHANGHAI 2026', 'WellAge Asia 2026', 'AFRICA EV MOBILITY EXPO KENYA 2025'];
  const resourcesOptions = ['Categories', 'Help Center', 'Sourcing Tips', 'Industry News', 'Supplier Directory'];

  const myAccountLinks = [
    'Messages', 'Quotes', 'Orders', 'Favorites', 'Browsing History', 'Post Sourcing Request'
  ];

  const handleDropdown = (key) => {
    setActiveDropdown(activeDropdown === key ? null : key);
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="mic-navbar">
        <div className="mic-container">
          {/* Logo */}
          <div className="mic-logo">
            <TbLetterM color='white' size="48" />
          </div>

          {/* Desktop Menu */}
          <div className="mic-menu-desktop">
            <div className="mic-dropdown-wrapper">
              <a href="/all-categories" className="mic-dropdown" onMouseEnter={() => setActiveDropdown('categories')}>
                All categories
              </a>
              {activeDropdown === 'categories' && (
                <div className="mic-dropdown-menu mega" onMouseLeave={() => setActiveDropdown(null)}>
                  <div className="mic-mega-grid">
                    {allCategories.map((cat, i) => (
                      <a key={i} href={`/category/${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="mic-mega-item">
                        {cat}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mic-dropdown-wrapper">
              <a href="/buyer-center" className="mic-dropdown" onMouseEnter={() => setActiveDropdown('buyer')}>
                Buyer center
              </a>
              {activeDropdown === 'buyer' && (
                <div className="mic-dropdown-menu simple">
                  {buyerCenterOptions.map((opt, i) => (
                    <a 
                      key={i} 
                      href={
                        opt === 'Secured Trading Service' 
                          ? '/secured-trading' 
                          : `/buyer/${opt.toLowerCase().replace(/ /g, '-')}`
                      } 
                      className="mic-dropdown-item"
                    >
                      {opt}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mic-dropdown-wrapper">
              <a href="/events" className="mic-dropdown" onMouseEnter={() => setActiveDropdown('events')}>
                Events
              </a>
              {activeDropdown === 'events' && (
                <div className="mic-dropdown-menu simple">
                  {eventsOptions.map((opt, i) => (
                    <a key={i} href={`/event/${opt.toLowerCase().replace(/ /g, '-').replace(/ & /g, '-')}`} className="mic-dropdown-item">{opt}</a>
                  ))}
                </div>
              )}
            </div>

            <div className="mic-dropdown-wrapper">
              <a href="/resources" className="mic-dropdown" onMouseEnter={() => setActiveDropdown('resources')}>
                Resources
              </a>
              {activeDropdown === 'resources' && (
                <div className="mic-dropdown-menu simple">
                  {resourcesOptions.map((opt, i) => (
                    <a key={i} href={`/resources/${opt.toLowerCase().replace(/ /g, '-')}`} className="mic-dropdown-item">{opt}</a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Desktop */}
          <div className="mic-right-desktop">
            <a href="/post-rfq" className="mic-icon-link"><GiBullseye /> Post my RFQ</a>
            <a href="/app" className="mic-icon-link"><FaMobileScreen /> App</a>

            <select defaultValue="English" className="mic-lang-select">
              <option>English</option>
              <option>Español</option>
              <option>Русский</option>
              <option>العربية</option>
            </select>

            {/* Sign in / Join Dropdown */}
            <div className="mic-auth-wrapper">
              <button
                className="mic-signin-btn"
                onClick={() => setActiveDropdown(activeDropdown === 'auth' ? null : 'auth')}
              >
                {currentUser 
                  ? `Hello, ${currentUserFirstName || 'User'}` 
                  : 'Sign in / Join'}
              </button>

              {activeDropdown === 'auth' && (
                <div className="mic-auth-dropdown">
                  <div className="mic-auth-content">
                    {currentUser ? (
                      <div style={{ padding: '20px', textAlign: 'center' }}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                          Welcome, {currentUserFirstName || 'User'}! 👋
                        </Typography>

                        {myAccountLinks.map((item, i) => (
                          <a
                            key={i}
                            href="#"
                            style={{ display: 'block', padding: '10px 0', color: '#666' }}
                            onClick={closeAll}
                          >
                            {item}
                          </a>
                        ))}

                        <Button
                          variant="contained"
                          fullWidth
                          onClick={handleLogout}
                          sx={{
                            mt: 3,
                            backgroundColor: '#ff5000',
                            '&:hover': { backgroundColor: '#e64500' },
                          }}
                        >
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      <>
                        <button onClick={handleSignInClick} className="mic-auth-btn red">
                          Sign In
                        </button>
                        <button onClick={handleJoinFreeClick} className="mic-auth-btn white">
                          Join Free
                        </button>

                        <div className="mic-or-divider">Or</div>

                        <div className="mic-social-login">
                          <a href="#" className="mic-social-btn google">G</a>
                          <a href="#" className="mic-social-btn facebook">f</a>
                          <a href="#" className="mic-social-btn linkedin">in</a>
                          <a href="#" className="mic-social-btn twitter">X</a>
                        </div>

                        <p className="mic-legal-text">
                          By clicking <strong>Sign in</strong>, <strong>Join Free</strong> or <strong>Continue with</strong> Google, Facebook, LinkedIn, X,<br />
                          I agree to the <a href="#">User Agreement</a> and the <a href="#">Privacy Policy</a>
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className="mic-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? '×' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mic-mobile-menu">
          <div className="mic-mobile-top">
            {currentUser ? (
              <div style={{ padding: '20px', textAlign: 'center' , color: 'white' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Hello, {currentUserFirstName || 'User'}! 👋
                </Typography>

                {myAccountLinks.map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{ display: 'block', padding: '10px 0', color: '#666' }}
                    onClick={closeAll}
                  >
                    {item}
                  </a>
                ))}

                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleLogout}
                  sx={{
                    mt: 3,
                    backgroundColor: '#ff5000',
                    '&:hover': { backgroundColor: '#e64500' },
                  }}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <button
                  className="mic-auth-btn red mobile"
                  onClick={() => {
                    closeAll();
                    navigate('/login');
                  }}
                >
                  Sign In
                </button>

                <button
                  className="mic-auth-btn white mobile"
                  onClick={() => {
                    closeAll();
                    navigate('/register');
                  }}
                >
                  Join Free
                </button>

                <div className="mic-social-login mobile">
                  <span>Or continue with:</span>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                    <a href="#" className="mic-social-btn facebook">f</a>
                    <a href="#" className="mic-social-btn linkedin">in</a>
                    <a href="#" className="mic-social-btn twitter">X</a>
                    <a href="#" className="mic-social-btn google">G</a>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;