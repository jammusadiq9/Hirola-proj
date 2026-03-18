import React from "react";
import { useNavigate } from "react-router-dom";

import aboutImg from "../../../../assets/Jewllery/about.webp"; // apni image path lagao
import "./About-sec.css";

const AboutSection = () => {
  const navigate = useNavigate();

  return (
    <div className="about-section">
      <div className="about-container">

        {/* Left Content */}
        <div className="about-left">
          <h2 className="about-title">
            WELCOME TO <span>HIRAOLA'S</span> STORE!
          </h2>

          <div className="about-line"></div>

          <p className="about-text">
            We Provide Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Repudiandae nisi fuga facilis, consequuntur, maiores eveniet voluptatum,
            omnis possimus temporibus aspernatur nobis animi in exercitationem vitae nulla!
            Adipisci ullam illum quisquam. Lorem ipsum dolor sit amet.
          </p>

          <button
            className="about-btn"
            onClick={() => navigate("/shop")}
          >
            Shop Now
          </button>
        </div>

        {/* Right Image */}
        <div className="about-right">
          <img src={aboutImg} alt="About Jewellery" />
        </div>
      </div>

      {/* Stats Section */}
      <div className="about-stats">
        <div className="about-stat-item">
         
          <h3>2169</h3>
          <p>Project Done</p>
        </div>

        <div className="about-stat-item">
         
          <h3>869</h3>
          <p>Awards Winned</p>
        </div>

        <div className="about-stat-item">
          
          <h3>689</h3>
          <p>Hours Worked</p>
        </div>

        <div className="about-stat-item">
          
          <h3>2169</h3>
          <p>Happy Customer</p>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;