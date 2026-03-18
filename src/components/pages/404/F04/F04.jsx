import { Link } from "react-router-dom";
import "./F04.css";

const F04 = () => {
  return (
    <div className="f04-wrapper">
      <div className="f04-container">

        <h1 className="f04-code">404</h1>

        <h2 className="f04-title">PAGE NOT BE FOUND</h2>

        <p className="f04-text">
          Sorry but the page you are looking for does not exist, have been removed,
          name changed or is temporarily unavailable.
        </p>

        <div className="f04-search">
          <input type="text" placeholder="Search..." />
          <span className="search-icon">🔍</span>
        </div>

        <Link to="/" className="home-btn">
          BACK TO HOME PAGE
        </Link>

      </div>
    </div>
  );
};

export default F04;