import React from "react";
import { Link } from "react-router-dom";
import "./Header-top.css";

const HeaderTop = () => {
  return (
    <div className="header-top">
      <div className="header-top-container">

        {/* Left Side */}
        <div className="header-top-left">
          Telephone Enquiry: (+123) 123 321 345
        </div>

        {/* Right Side */}
        <div className="header-top-right">

          {/* Currency */}
          <div className="header-item">
            Currency ▾
            <div className="dropdown">
              <div>€ EUR</div>
              <div>£ Pound Sterling</div>
              <div>$ US Dollar</div>
            </div>
          </div>

          {/* Language */}
          <div className="header-item">
            Language ▾
            <div className="dropdown">
              <div>English</div>
              <div>Français</div>
            </div>
          </div>

          {/* My Account */}
          <div className="header-item">
            My Account ▾
            <div className="dropdown">
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
