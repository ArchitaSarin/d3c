import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import "./nav.css";
import logo from "./images/navlogo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" className="logo-link"> 
            <img src={logo} alt="D3C Logo" className="logo-image" /> 
          </Link>
        </div>
        
        <div className={`navbar-menu ${mobileMenuOpen ? 'navbar-menu-open' : ''}`}>
          <div className="nav-item">
            <Link 
              to="/about" 
              className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link> 
          </div>
          <div className="nav-item">
            <Link 
              to="/projects" 
              className={`nav-link ${isActive('/projects') ? 'nav-link-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </Link>
          </div>
          <div className="nav-item">
            <Link 
              to="/team" 
              className={`nav-link ${isActive('/team') ? 'nav-link-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Team
            </Link>
          </div>
        </div>

        <div className="navbar-actions">
          <button className="join-button">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform"
               target="_blank"
               rel="noopener noreferrer">
              Join Us
            </a>
          </button>
          
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-active' : ''}`}></span>
            <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-active' : ''}`}></span>
            <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-active' : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
