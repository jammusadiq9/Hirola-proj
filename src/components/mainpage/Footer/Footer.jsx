import React from "react";
import "./Footer.css"; // import the CSS file
import img1 from '../../../assets/1.webp'
import fb from '../../../assets/Jewllery/facebook.png'
import twiter from '../../../assets/Jewllery/twitter.png'
import insta from '../../../assets/Jewllery/instagram.png'
import google from '../../../assets/Jewllery/social.png'
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* About Section */}
        <div className="footer-about">
          <h2 className="footer-logo">
          <img src={img1} alt="Myname" />
          </h2>
          <p>
            We are a team of designers and developers that create high quality HTML Template & Woocommerce, Shopify Theme.
          </p>
          <div className="footer-social">
            <a href="#" ><img src={fb} alt="facebook error" /></a>
            <a href="#"><img src={twiter} alt="facebook error" /></a>
            <a href="#"><img src={insta} alt="facebook error" /></a>
            <a href="#"><img src={google} alt="facebook error" /></a>
          </div>
        </div>

        {/* Product Links */}
        <div className="footer-links">
          <h3>PRODUCT</h3>
          <ul>
            <li><a href="#">Prices drop</a></li>
            <li><a href="#">New products</a></li>
            <li><a href="#">Best sales</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>

        {/* About Us Links */}
        <div className="footer-links-about">
          <h3>ABOUT US</h3>
          <ul>
            <li><span role="img" aria-label="location">📍</span> Address: The Barn, Ullenhall, Henley in Arden B578 5CC, England</li>
            <li><span role="img" aria-label="phone">☎️</span> Call Us: +123 321 345</li>
            <li><span role="img" aria-label="email">✉️</span> Email: info@yourdomain.com</li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <h3>SIGN UP FOR NEWSLETTER</h3>
          <p>Subscribe to our newsletters now and stay up-to-date with new collections</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter Your Email" />
            <button>✉️</button>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          Online Shopping/ Promotions/ My Orders/ Help/ Customer Service/ Support/ Most Populars/ New Arrivals/ Special Products/ Manufacturers/
          Our Stores/ Shipping/ Payments/ Warantee/ Refunds/ Checkout/ Discount/ Refunds/ Policy Shipping/
        </p>
        <div className="footer-payments">
        
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" alt="Amex" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" />
        </div>
        <p className="footer-copyright">
          Copyright © 2022 <span>Hiraola</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
