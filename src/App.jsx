
import  { useEffect } from 'react';
import React, {  Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


const Navbar = React.lazy(() => import('./componants/Navbar'));
import './componants/Navbar.css';
const HeroSection = React.lazy(() => import('./componants/Hero/HeroSection'));
import './componants/Hero/HeroSection.css';
const FeaturesSection = React.lazy(() => import('./componants/Features/FeaturesSection'));
import './componants/Features/FeaturesSection.css'
const ProductShowcase = React.lazy(() => import('./componants/ProductShowcase/ProductShowcase'));
import './componants/ProductShowcase/ProductsShowcase.css';
const SuppliersSection = React.lazy(() => import('./componants/Suppliers/SuppliersSection'));
import './componants/Suppliers/SuppliersSection.css'
const RecommendedSection = React.lazy(() => import('./componants/Recommended/RecommendedSection'));
import './componants/Recommended/RecommendedSection.css'
const StepsSection = React.lazy(() => import('./componants/Steps/StepsSection'));
import './componants/Steps/StepsSection.css'
const ProtectionSection = React.lazy(() => import('./componants/Protection/ProtectionSection'));
import './componants/Protection/ProtectionSection.css'
const NewsAndTestimonialsSection = React.lazy(() => import('./componants/NewsAndTestimonials/NewsAndTestimonialsSection'));
import './componants/NewsAndTestimonials/NewsAndTestimonialsSection.css'
const AppPromoSection = React.lazy(() => import('./componants/AppPromo/AppPromoSection'));
import './componants/AppPromo/AppPromoSection.css'
const Footer = React.lazy(() => import('./componants/Footer/Footer'));
import './componants/Footer/Footer.css'



const LoginPage = React.lazy(() => import('./pages/Login/LoginPage'));


const RegisterPage = React.lazy(() => import('./pages/Register/RegisterPage'));

const SecuredTradingPage = React.lazy(() => import('./pages/SecuredTrading/SecuredTradingPage'));
import './pages/SecuredTrading/SecuredTradingPage.css'
const PostRfqPage = React.lazy(() => import('./pages/PostRfq/PostRfqPage'));
import './pages/PostRfq/PostRfqPage.css'

import LazyLoader from './componants/LazyLoader';



const HomePage = () => {
  useEffect(() => {
    const backToTopBtn = document.querySelector('.back-to-top-btn');

    if (!backToTopBtn) return;

    const toggleBackToTop = () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleBackToTop);
    return () => window.removeEventListener('scroll', toggleBackToTop);
  }, []);

  

  

  
  
  return (
    <>
    <Suspense fallback={<LazyLoader />}>
     <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ProductShowcase />
      <SuppliersSection />
      <RecommendedSection />
      <StepsSection />
      <ProtectionSection />
      <NewsAndTestimonialsSection />
      <AppPromoSection />
      <Footer />
      </Suspense>
    </>
  );
};

function App() {
  return (
    <Router>
      <Suspense fallback={<LazyLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/secured-trading" element={<SecuredTradingPage />} />
        <Route path="/post-rfq" element={<PostRfqPage />} />
      </Routes>
      </Suspense>
    </Router>
  );
}

export default App;