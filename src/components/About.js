import React, { useEffect, useRef } from 'react';
import './about.css';
import groupPhoto from './images/group3.png';
import star from './images/star.png';
import board from './images/board.png';

const AboutUs = () => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <div className="about-us">
      <section className="mission-section" ref={addToRefs}>
        <div className="hero-image-container">
          <img src={groupPhoto} alt="D3C Team Members" className="group-photo" />
          <div className="hero-overlay"></div>
        </div>
        <div className="mission-content">
          <h2 className="gradient-text">Our Mission</h2>
          <p className="mission-description">
            At D3C, our mission is to inspire social reform through art, design, tech, and research. 
            We strive to improve both student life and community well-being, forging connections that 
            extend beyond campus borders. Our warm, vibrant community brings together people from all 
            backgrounds, empowering them to collaborate, experiment, and innovate. By nurturing genuine 
            relationships and championing creativity, we aim to uplift not only our members but the 
            communities we serve—proving that when passion and purpose unite, transformative progress 
            is within reach.
          </p>
        </div>
      </section>

      <section className="founding-story" ref={addToRefs}>
        <div className="section-container">
          <h2 className="section-title">Our Founding Story</h2>
          <div className="story-content">
            <div className="story-text">
              <p>
                D3C's journey began in October 2023, born from a lightbulb moment in Parsa's sociology class. 
                While brainstorming ways to combine his two passions—computer science and social studies—Parsa 
                realized that no club on campus was dedicated to using tech and data to support community-driven 
                initiatives. Determined to fill this void, he reached out to friends and fellow students.
              </p>
              <p>
                Among them was Divya, whose vision expanded D3C's scope to embrace not just technology and data, 
                but also physical art and diverse storytelling mediums. Around the same time, Miguel joined and 
                helped define the club's philosophical and structural foundations, ensuring that D3C would be a 
                hub for empowering both the campus community and the students who drive it.
              </p>
              <p>
                United by their shared belief in the power of interdisciplinary collaboration, they formed D3C—a 
                space where art, tech, data, and community come together to spark meaningful change.
              </p>
            </div>
            <div className="story-visual">
              <div className="image-container">
                <img src={board} alt="D3C Founders" className="founding-image" />
                <div className="floating-star-decoration">
                  <img src={star} alt="Star decoration" className="star-decoration" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="core-values" ref={addToRefs}>
        <div className="section-container">
          <h2 className="section-title">Core Values</h2>
          <div className="values-grid">
            <div className="value-card collaboration-card">
              <div className="card-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>We bring together students from different disciplines to co-create data-driven solutions that drive social change.</p>
              <div className="card-glow"></div>
            </div>
            <div className="value-card commitment-card">
              <div className="card-icon">💪</div>
              <h3>Commitment</h3>
              <p>We uphold our mission by consistently showing up, supporting our team, and following through on impactful, purpose-driven work.</p>
              <div className="card-glow"></div>
            </div>
            <div className="value-card inclusivity-card">
              <div className="card-icon">🌈</div>
              <h3>Inclusivity</h3>
              <p>We foster a community where all voices are welcomed and respected, ensuring diverse perspectives shape our projects and initiatives.</p>
              <div className="card-glow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section" ref={addToRefs}>
        <div className="cta-container glass">
          <h3>Ready to Make a Difference?</h3>
          <p>Join our community of changemakers and help us create meaningful impact through innovative collaboration.</p>
          <div className="cta-buttons">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform" 
               className="btn btn-primary"
               target="_blank"
               rel="noopener noreferrer">
              Join Our Community
            </a>
            <a href="/projects" className="btn btn-secondary">
              View Our Projects
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

