import React from "react";
import { Link } from "react-router-dom";
import img1 from "../../../assets/Jewllery/1_5.webp";
import img2 from "../../../assets/Jewllery/1_6.webp";
import "./Category-banner.css";

const categoryBanners = [
  {
    id: 1,
    image: img1,
    link: "/category/diamond-necklace",
    alt: "Diamond Necklace",
  },
  {
    id: 2,
    image: img2,
    link: "/category/diamond-earring",
    alt: "Diamond Earring",
  },
];

const CategoryBanner = () => {
  return (
    <div className="category-banner-section">
      {categoryBanners.map((banner) => (
        <Link
          key={banner.id}
          to={banner.link}
          className="category-banner-card"
        >
          <img src={banner.image} alt={banner.alt} />
        </Link>
      ))}
    </div>
  );
};

export default CategoryBanner;