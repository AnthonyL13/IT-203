import React from "react";

function Header() {
  return (
    <header className="top-bar">
      <div className="icons">
        <img
          src="images/theme_switch.png"
          alt="Theme"
          className="theme-icon"
        />
        <img
          src="images/user_logo_small.png"
          alt="User"
          className="user-icon"
        />
      </div>
    </header>
  );
}

export default Header;
