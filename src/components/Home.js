import React, { useEffect, useState } from "react";
import "./Home.css";
import logo from "./images/logohome.png";
import vid1 from "./images/RotatingStar.mp4";
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="home-page">
      {/* Interactive background with parallax effect */}
      <div className="background-container">
        <video autoPlay loop muted playsInline className="video-background">
          <source src={vid1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="parallax-overlay"></div>
      </div>

      <main className={`content ${isLoaded ? 'content-loaded' : ''}`}>
        <div className="logo-container fade-in-up">
          <img 
            src={logo} 
            alt="Davis Data Driven Change Logo" 
            className="logo-home"
          />
        </div>
       
        <p className="subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          inspiring social reform through collaborative art, design, tech, & research
        </p>
        
        <div className="buttons-container fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link to="/about" className="btn btn-secondary learn-more-btn">
            <span>Learn More</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary join-us-btn"
          >
            <span>Join Us</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
