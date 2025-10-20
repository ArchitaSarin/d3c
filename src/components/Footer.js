import React from 'react';
import './footer.css';
import logo from './images/navlogo.png'; // Path to the logo
import instagramIcon from './images/instagram.png'; // Path to Instagram icon
import linktreeIcon from './images/linktree.png'; // Path to Linktree icon
import emailIcon from './images/email.png'; // Path to Email icon
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    /*<footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Davis Data Driven Change Logo" className="footer-logo" />
        <p>Davis Data Driven Change</p>
      </div>
      <div className="footer-right">
        <div className="footer-nav">
            <Link to="/about">About Us</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/team">Team</Link>
            <button className="btn-footer">
                <Link to="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform">Join</Link>
            </button>
        </div>
        <p className="footer-text">
          Want to collaborate or have any questions?<br />
          Contact us through email or Instagram.
        </p>
        <div className="footer-icons">
          <a href="https://www.instagram.com/d3cdavis/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <img src={instagramIcon} alt="Instagram" />
          </a>
          <a href="https://linktr.ee/d3cdavis?fbclid=PAZXh0bgNhZW0CMTEAAaaK4bbg9HPKPeEnhw_IkPBVoAJZyTaL9oYG-D-1DJ4yzrXos26HAAL--bw_aem_92UZgGF3hCiJbxigVRMdZA" aria-label="Linktree">
            <img src={linktreeIcon} alt="Linktree" />
          </a>
          <a href="d3cdavis@gmail.com" aria-label="Email">
            <img src={emailIcon} alt="Email" />
          </a>
        </div>
      </div>
    </footer>*/

    <footer className="footer">
    <div className="footer-container">
      <div className="footer-logo-section">
        <div className="footer-logo">
          <img src={logo} alt="Davis Data Driven Change Logo" className="footer-logo" />
        </div>
        <div className="footer-brand">
          <p>Davis Data Driven Change</p>
        </div>
      </div>

      <div className="footer-contact">
        <div className="footer-links">
          <Link to="/about">About Us</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/team">Team</Link>
          <Link to="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform">Join</Link>
        </div>
        <div className="contact-text">
          <p>Want to collaborate or have any questions?</p>
          <p>Contact us through email or Instagram.</p>
        </div>
        <div className="social-icons">
          <a href="https://www.instagram.com/d3cdavis/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <img src={instagramIcon} alt="Instagram" />
          </a>
          <a href="https://linktr.ee/d3cdavis?fbclid=PAZXh0bgNhZW0CMTEAAaaK4bbg9HPKPeEnhw_IkPBVoAJZyTaL9oYG-D-1DJ4yzrXos26HAAL--bw_aem_92UZgGF3hCiJbxigVRMdZA" aria-label="Linktree">
            <img src={linktreeIcon} alt="Linktree" />
          </a>
          <a href="d3cdavis@gmail.com" aria-label="Email">
            <img src={emailIcon} alt="Email" />
          </a>
        </div>
      </div>
    </div>
    </footer>
  );
};

export default Footer;
