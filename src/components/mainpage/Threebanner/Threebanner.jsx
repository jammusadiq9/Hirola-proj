import React from "react";
import "./ThreeBanner.css";
import img1 from '../../../assets/Jewllery/3-1.webp'
import img2 from '../../../assets/Jewllery/3_2.webp'
import img3 from '../../../assets/Jewllery/3_3.webp'

const ThreeBanner = () => {
  return (
    <section className="threebanner-section">

      <div className="threebanner-card">
        <img
          src={img1}
          alt="Banner"
          className="threebanner-img"
        />
      </div>

      <div className="threebanner-card">
        <img
          src={img2}
          alt="Banner"
          className="threebanner-img"
        />
      </div>

      <div className="threebanner-card">
        <img
          src={img3}
          alt="Banner"
          className="threebanner-img"
        />
      </div>

    </section>
  );
};

export default ThreeBanner;
