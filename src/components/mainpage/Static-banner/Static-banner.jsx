import './Static-banner.css';
import staticBannerImg from '../../../assets/Jewllery/static-banner.webp';
import React from 'react';
import { Link } from 'react-router-dom';

const StaticBanner = () => {
  return (
    <div className="static-banner">
      <div className='banner-img-container'>
        <img src={staticBannerImg} alt="static banner" className="static-banner-img" />
        {/* Content over the image */}
        <div className='banner-content'>
            <p className='banner-p'><span className='discount-off'>-25% Off</span> This Week</p>
          <h2 className='banner-title'>Featured Product</h2>
          <h3 className='banner-subtitle'>Meito Accessories 2022</h3>
          <p className='banner-price'>Starting at <span className='price-highlight'>£199.00</span></p>
         <Link to='/shop'> <button className='banner-button'>Shopping Now</button></Link>
        </div>
      </div>
    </div>
  );
};

export default StaticBanner;
