import React from "react";
import "./AboutTeam.css";

import aboutP1 from "../../../../assets/Jewllery/aboutP1.webp";
import aboutP2 from "../../../../assets/Jewllery/aboutP2.webp";
import aboutP3 from "../../../../assets/Jewllery/aboutP3.webp";
import aboutP4 from "../../../../assets/Jewllery/aboutP4.webp";

const teamData = [
  {
    id: 1,
    name: "Timothy Beck",
    role: "IT Expert",
    email: "info@example.com",
    img: aboutP1,
  },
  {
    id: 2,
    name: "Sarah Sanchez",
    role: "Web Designer",
    email: "info@example.com",
    img: aboutP2,
  },
  {
    id: 3,
    name: "Edwin Adams",
    role: "Content Writer",
    email: "info@example.com",
    img: aboutP4,
  },
  {
    id: 4,
    name: "Anny Adams",
    role: "Marketing Officer",
    email: "info@example.com",
    img: aboutP3,
  },
];

const AboutTeam = () => {
  return (
    <div className="about-team-section">
      <div className="about-team-container">
        <h2 className="about-team-title">Our Team</h2>

        <div className="about-team-grid">
          {teamData.map((member) => (
            <div className="about-team-card" key={member.id}>
              <div className="about-team-img">
                <img src={member.img} alt={member.name} />
              </div>

              <h3>{member.name}</h3>
              <p className="about-team-role">{member.role}</p>
              <p className="about-team-email">{member.email}</p>

              <div className="about-team-social">
                <span>F</span>
                <span>T</span>
                <span>Y</span>
                <span>G</span>
                <span>I</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutTeam;