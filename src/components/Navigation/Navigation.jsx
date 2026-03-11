import React from "react";
import { Link } from "react-router-dom";
import "./Navigation.css";

function Navigation({ isLoggedIn }) {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <Link to="/">Home</Link>
        </li>
        {isLoggedIn && (
          <li className="navigation__item">
            <Link to="/saved-news">Saved Articles</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
