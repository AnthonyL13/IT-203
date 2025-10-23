import React from "react";
import "../css/login.css";

function Login() {
  return (
    <div>
      {/* Header */}
      <header>
        <div className="site-title">
          <img className="site-logo" src="../images/sjc-logo.png" alt="logo" />
          <h1 className="site-caption">IT 203</h1>
        </div>
        <div className="header-right">
          <img
            className="theme-switch"
            src="../images/theme_switch.png"
            alt="theme switch icon"
          />
          <img
            className="active-user"
            src="../images/user_logo_small.png"
            alt="user icon"
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        <form className="login-container">
          <img src="../images/user_logo_big.png" alt="user icon" />
          <input type="text" id="username" placeholder="Username" />
          <input type="password" id="password" placeholder="Password" />
          <button type="submit" id="login" className="btn-login">
            <img src="../images/key-6313.png" alt="key icon" />
            <span>Login</span>
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer>
        <span>Web Systems and Technologies 2025</span>
      </footer>
    </div>
  );
}

export default Login;
