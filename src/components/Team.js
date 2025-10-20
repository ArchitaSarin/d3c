import React, { useState } from "react";
import styles from "./teams.css";
import miguel from "./images/headshot/miguel.png";
import archita from "./images/headshot/DSC03047 2 - Archita Sarin.JPG";
import david from "./images/headshot/IMG_2986 2 - David Kim.jpg";
import meghana from "./images/headshot/IMG_6212 - Meghana Kotha.HEIC";
import milagros from "./images/headshot/IMG_9482 - Milagros Molinari.jpeg";
import manushri from "./images/headshot/linkedin_pic - Manushri Rane.png";
import board from "./images/board2.png";
import star from "./images/star.png";
import largerStar from "./images/largerstar.png";

const boardMembersData = {
  "Projects Team": [
    { 
      name: "Miguel Rezapour", 
      role: "Project Coordinator", 
      headshot: miguel,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
  ],
  "Operations Team": [
    { 
      name: "Milagros Molinari", 
      role: "Event Lead", 
      headshot: milagros,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
    { 
      name: "Archita Sarin", 
      role: "Infrastructure and Finance Lead", 
      headshot: archita,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
    { 
      name: "David Kim", 
      role: "Community Empowerment Lead", 
      headshot: david,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
    { 
      name: "Meghana Kotha", 
      role: "Community Empowerment Lead", 
      headshot: meghana,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
  ],
  "Social Media Team": [
    { 
      name: "Manushri Rane", 
      role: "Marketing Lead", 
      headshot: manushri,
      babyPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" // Placeholder baby photo
    },
  ],
};


const TeamPage = () => {

  return (
    <div className={"team"}>
      {/* Banner Section */}
      <div className={"team-section"}>
        <img src={board} alt="Board Photo" className="group-photo" />
        <div className="floating-stars">
          <img src={star} alt="Star decoration" className="star-decoration star-1" />
          <img src={star} alt="Star decoration" className="star-decoration star-2" />
          <img src={largerStar} alt="Large star decoration" className="star-decoration star-3" />
          <img src={star} alt="Star decoration" className="star-decoration star-4" />
          <img src={star} alt="Star decoration" className="star-decoration star-5" />
        </div>
        <div className="team-content">
          <h2>Our Team</h2>
          <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>

      {/* Board Members Section */}
      <div className={"board-section"}>
        <h2>Board Members</h2>
        
        {/* Projects Team */}
        <div className="team-row">
          <div className="team-row-header">
            <img src={star} alt="Star decoration" className="row-star-decoration left" />
            <h3 className="team-row-title">Projects Team</h3>
            <img src={star} alt="Star decoration" className="row-star-decoration right" />
          </div>
          <div className="board-members-row">
            {boardMembersData["Projects Team"].map((member, idx) => (
              <div key={idx} className="member-card">
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img src={member.headshot} alt={member.name} className="member-image" />
                    </div>
                    <div className="flip-card-back">
                      <img src={member.babyPhoto} alt={`${member.name} baby photo`} className="member-baby-image" />
                    </div>
                  </div>
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Operations Team */}
        <div className="team-row">
          <div className="team-row-header">
            <img src={largerStar} alt="Star decoration" className="row-star-decoration left" />
            <h3 className="team-row-title">Operations Team</h3>
            <img src={largerStar} alt="Star decoration" className="row-star-decoration right" />
          </div>
          <div className="board-members-row">
            {boardMembersData["Operations Team"].map((member, idx) => (
              <div key={idx} className="member-card">
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img src={member.headshot} alt={member.name} className="member-image" />
                    </div>
                    <div className="flip-card-back">
                      <img src={member.babyPhoto} alt={`${member.name} baby photo`} className="member-baby-image" />
                    </div>
                  </div>
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Team */}
        <div className="team-row">
          <div className="team-row-header">
            <img src={star} alt="Star decoration" className="row-star-decoration left" />
            <h3 className="team-row-title">Social Media Team</h3>
            <img src={star} alt="Star decoration" className="row-star-decoration right" />
          </div>
          <div className="board-members-row">
            {boardMembersData["Social Media Team"].map((member, idx) => (
              <div key={idx} className="member-card">
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img src={member.headshot} alt={member.name} className="member-image" />
                    </div>
                    <div className="flip-card-back">
                      <img src={member.babyPhoto} alt={`${member.name} baby photo`} className="member-baby-image" />
                    </div>
                  </div>
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

const MemberCard = ({ name, role, imgSrc }) => {
  return (
    <div className={styles.memberCard}>
      <img src={imgSrc}/>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
};

export default TeamPage;