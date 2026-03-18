import React from 'react';
import img1 from '../../../assets/1 (1).webp';
import img2 from '../../../assets/2.webp';
import img3 from '../../../assets/3.webp';
import img4 from '../../../assets/4 (1).webp';
import './Features.css';

const Features = () => {
  const features = [
    {
      image: img1,
      title: 'Free Uk Standard Delivery',
      description: 'Designated day delivery'
    },
    {
      image: img2,
      title: 'Freshyly Prepared Ingredients',
      description: 'Made for your delivery date'
    },
    {
      image: img3,
      title: '98% Of Anta Clients',
      description: 'Reach their personal goals set'
    },
    {
      image: img4,
      title: 'Winner Of 15 Awards',
      description: 'Healthy food and drink 2022'
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-block">
            <div className="feature-icon">
              <img src={feature.image} alt={feature.title} className="feature-image" />
            </div>
            <div className="feature-content">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="features-divider"></div>
    </section>
  );
};

export default Features;

