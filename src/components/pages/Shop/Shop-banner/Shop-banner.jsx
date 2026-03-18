import React from "react";
import "./Shop-banner.css";
import bgImage from "../../../../assets/bgsop.webp";

const ShopBanner = ({
  backgroundImage = bgImage,
  title = "SHOP",
  breadcrumbs = [{ name: "Home", link: "/" }, { name: "Shop Left Sidebar" }],
}) => {
  return (
    <section
      className="shop-banner"
      style={{ backgroundImage: `url(${backgroundImage})` }}
      aria-label="shop banner"
    >
      <div className="shop-banner-overlay" />

      <div className="shop-banner-content">
        <h1 className="shop-banner-title">{title}</h1>

        <nav aria-label="breadcrumb" className="shop-breadcrumbs">
          {breadcrumbs.map((crumb, index) => {
            if (crumb.link && index !== breadcrumbs.length - 1) {
              return (
                <a
                  key={index}
                  href={crumb.link}
                  className="shop-breadcrumb-link"
                >
                  {crumb.name}
                </a>
              );
            } else {
              return (
                <span key={index} className="shop-breadcrumb-text">
                  {crumb.name}
                  {index !== breadcrumbs.length - 1 && " › "}
                </span>
              );
            }
          })}
        </nav>
      </div>
    </section>
  );
};

export default ShopBanner;
