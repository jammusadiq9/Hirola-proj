import React, { useState } from 'react';
import img4 from '../../../assets/4.webp';
import img5 from '../../../assets/5.webp';
import './Carousel.css';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      discount: "-10% Off This Week",
      title: "Phantom4",
      subtitle: "Pro+ Obsidian",
      price: "£809.00",
      buttonText: "SHOPPING NOW",
      bgImage: img4,
      portraitImage: img4
    },
    {
      discount: "-15% Off This Week",
      title: "Phantom5",
      subtitle: "Pro+ Premium",
      price: "£999.00",
      buttonText: "SHOP NOW",
      bgImage: img5,
      portraitImage: img5
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div
      className="hero-carousel"
      style={{
        backgroundImage: `url(${currentSlideData.bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="carousel-container">
        <button className="carousel-arrow carousel-arrow-left" onClick={prevSlide} aria-label="Previous slide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="carousel-content">
          <div className="carousel-text-section" key={currentSlide}>
            <div className="carousel-discount-tag">
              <span className="discount-off">{currentSlideData.discount.split(' ')[0]} {currentSlideData.discount.split(' ')[1]}</span>
              <span className="discount-week"> {currentSlideData.discount.split(' ').slice(2).join(' ')}</span>
            </div>
            <h1 className="carousel-title">{currentSlideData.title}</h1>
            <h2 className="carousel-subtitle">{currentSlideData.subtitle}</h2>
            <div className="carousel-price">
              Starting at <span className="price-highlight">{currentSlideData.price}</span>
            </div>
            <button className="carousel-button">{currentSlideData.buttonText}</button>
          </div>

        </div>

        <button className="carousel-arrow carousel-arrow-right" onClick={nextSlide} aria-label="Next slide">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Carousel;

