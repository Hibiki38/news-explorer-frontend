import React from "react";
import Navigation from "../Navigation/Navigation";
import "./Header.css";

function Header({ onLoginClick, isLoggedIn }) {
  return (
    <header className="header">
      <div className="page__container">
        <h1>News Explorer</h1>
        <Navigation isLoggedIn={isLoggedIn} />
        <div className="header__buttons">
          {!isLoggedIn && <button onClick={onLoginClick}>Sign In</button>}
        </div>
      </div>
    </header>
  );
}

export default Header;
