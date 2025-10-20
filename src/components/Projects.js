import React, { useEffect, useRef, useState } from "react";
import "./Projects.css";
import palestine from "./images/palestine.png";
import mhbd from "./images/mhbd.png";
import safeher from "./images/safeher.png";
import projPhoto from "./images/proj_bg2.png";
import star from "./images/star.png";
import largerStar from "./images/largerstar.png";

const Projects = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const sectionRefs = useRef([]);

  useEffect(() => {
    setIsLoaded(true);
    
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

  const upcomingProjectTopics = [
    {
      id: 1,
      title: "Mental Health",
      description: "Exploring innovative approaches to mental wellness and support systems",
      icon: "🧠"
    },
    {
      id: 2,
      title: "Bill Passing",
      description: "Advocating for legislative change through data-driven research and community mobilization",
      icon: "📋"
    },
    {
      id: 3,
      title: "International Human Rights",
      description: "Raising awareness and supporting global human rights initiatives",
      icon: "🌍"
    },
    {
      id: 4,
      title: "Disability & Accessibility",
      description: "Creating inclusive solutions and breaking down barriers in our communities",
      icon: "♿"
    },
    {
      id: 5,
      title: "Public Health & Food Insecurity",
      description: "Addressing health disparities and food access challenges",
      icon: "🍎"
    },
    {
      id: 6,
      title: "Art Preservation",
      description: "Protecting and celebrating cultural heritage through technology and community engagement",
      icon: "🎨"
    },
    {
      id: 7,
      title: "Climate Change",
      description: "Developing sustainable solutions and environmental advocacy initiatives",
      icon: "🌱"
    }
  ];

  const pastProjects = [
    {
      id: 1,
      title: "ANCOR",
      description: "A full-stack website designed to educate students and community members on pressing social issues, fostering awareness and informed action.",
      category: "Web Development",
      semester: "Fall '24",
      tags: ["React", "Node.js", "Education"]
    },
    {
      id: 2,
      title: "Palestine Project",
      description: "An interactive ArcGIS-powered website that documents and visualizes ongoing issues, aiming to inform and mobilize local communities.",
      category: "Web Development",
      semester: "Fall '24",
      image: palestine,
      tags: ["ArcGIS", "Data Visualization", "Social Impact"]
    },
    {
      id: 3,
      title: "LGBTQIA+ Art Exhibit",
      description: "An impactful art exhibit celebrating the rich identities, experiences, and history of the LGBTQIA+ community through visual storytelling.",
      category: "Art Project",
      semester: "Fall '24",
      tags: ["Exhibition", "Community", "Art"]
    },
    {
      id: 4,
      title: "Public Health Campaign",
      description: "A powerful video campaign raising awareness about food insecurity and its impact on underserved populations, combining storytelling with public education.",
      category: "Video Campaign",
      semester: "Fall '24",
      tags: ["Video Production", "Public Health", "Awareness"]
    },
    {
      id: 5,
      title: "Moo'd Mental Wellness App",
      description: "A full-stack mental wellness app built to support UC Davis students by providing mood tracking, personalized resources, and accessible mental health tools.",
      category: "Mobile App",
      semester: "Fall '24",
      tags: ["React Native", "Mental Health", "Mobile"]
    },
    {
      id: 6,
      title: "Women's Rights Research",
      description: "A data-driven project exposing gender inequality in the workforce, using analytics to advocate for women's rights and workplace safety reforms.",
      category: "Research",
      semester: "Fall '24",
      tags: ["Data Analysis", "Research", "Advocacy"]
    },
    {
      id: 7,
      title: "safeHER",
      description: "A comprehensive safety platform designed to protect and empower women through technology, community support, and resource sharing.",
      category: "Web Development",
      semester: "Spring '23",
      image: safeher,
      tags: ["Safety", "Women Empowerment", "Technology"]
    },
    {
      id: 8,
      title: "Mental Health & Body Dysmorphia Project",
      description: "An educational campaign addressing mental health stigma and body image issues through art therapy and peer support networks.",
      category: "Art Project",
      semester: "Spring '23",
      image: mhbd,
      tags: ["Mental Health", "Art Therapy", "Education"]
    },
  ];


  return (
    <div className="projects-page">
      {/* Hero Section */}
      <header className="projects-banner" ref={addToRefs}>
        <div className="hero-image-container">
          <img src={projPhoto} alt="D3C Projects Overview" className="projects-photo" />
          <div className="hero-overlay"></div>
        </div>
        <div className="banner-content">
          <h1 className="gradient-text">Our Projects</h1>
          <p className="banner-description">
            Discover how we're making a difference through innovative technology, creative art, 
            and data-driven research that addresses real-world challenges in our communities.
          </p>
          <div className="stats-preview glass">
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Active Members</span>
            </div>
            <div className="stat">
              <span className="stat-number">12+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">3</span>
              <span className="stat-label">Years of Impact</span>
            </div>
          </div>
        </div>
      </header>

      {/* Current Project Topics Section */}
      <section className="current-projects" ref={addToRefs}>
        <div className="section-container">
          <div className="section-header">
            <div className="section-title-with-stars">
              <img src={star} alt="Star decoration" className="section-star left" />
              <h2 className="section-title">What's Coming Next</h2>
              <img src={star} alt="Star decoration" className="section-star right" />
            </div>
            <p className="section-subtitle">
              Exciting new project areas we're exploring. Stay tuned to learn more about our upcoming initiatives!
            </p>
          </div>
          
          <div className="topics-grid">
            {upcomingProjectTopics.map((topic, index) => (
              <div key={topic.id} className={`topic-card ${isLoaded ? 'animate-in' : ''}`} 
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="topic-icon">{topic.icon}</div>
                <h3 className="topic-title">{topic.title}</h3>
                <p className="topic-description">{topic.description}</p>
                <div className="coming-soon-badge">Coming Soon</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Projects Section */}
      <section className="past-projects" ref={addToRefs}>
        <div className="section-container">
          <div className="section-header">
            <div className="section-title-with-stars">
              <img src={largerStar} alt="Star decoration" className="section-star left" />
              <h2 className="section-title">Previous Projects</h2>
              <img src={largerStar} alt="Star decoration" className="section-star right" />
            </div>
            <p className="section-subtitle">
              Completed initiatives that have made lasting impact in our communities
            </p>
          </div>
          
          <div className="projects-grid past-grid">
            {pastProjects.map((project, index) => (
              <div key={project.id} className={`project-card past-card ${isLoaded ? 'animate-in' : ''}`}
                   style={{ animationDelay: `${index * 0.1}s` }}>
                {project.image && (
                  <div className="card-image">
                    <img src={project.image} alt={project.title} className="project-image" />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <span className="project-semester">{project.semester}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="card-content">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-semester">{project.semester}</span>
                  </div>
                  
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  
                  
                  <div className="card-action">
                    <button className="btn btn-primary learn-more-btn">
                      View Details
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="projects-cta" ref={addToRefs}>
        <div className="cta-container glass">
          <h3>Have a Project Idea?</h3>
          <p>We're always looking for new ways to make a positive impact. Share your ideas with us!</p>
          <div className="cta-actions">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScd3CKC95_SCDoidgpWHPHcYlNm_8bZA_qzGJ75KKxyUGhV0g/viewform" 
               className="btn btn-primary"
               target="_blank"
               rel="noopener noreferrer">
              Submit an Idea
            </a>
            <a href="/team" className="btn btn-secondary">
              Join Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
