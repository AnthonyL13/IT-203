import React from "react";
import "../css/user.css";

function User() {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src="../images/sjc-logo.png" alt="Logo" className="logo" />
          <h2>IT 203</h2>
        </div>
        <nav>
          <ul>
            <li>
              <a href="dashboard.html">Dashboard</a>
            </li>
            <li>
              <a href="/users" className="active">
                Users
              </a>
            </li>
            <li>
              <a href="/logout">Logout</a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <div className="icons">
            <img
              src="../images/theme_switch.png"
              alt="Theme"
              className="theme-icon"
            />
            <img
              src="../images/user_logo_small.png"
              alt="User"
              className="user-icon"
            />
          </div>
        </header>

        <section className="content">
          <div className="content-header">
            <h1>User Accounts</h1>
            <button className="add-btn">Add</button>
          </div>

          <div className="user-grid">
            <div className="user-card">
              <div className="avatar">
                <img src="../images/anthony.png" alt="Anthony Leonor" />
              </div>
              <h3>Anthony Leonor</h3>
              <p>@anthonyleonor_13</p>
              <button className="edit-btn">Edit</button>
            </div>

            <div className="user-card">
              <div className="avatar">
                <img src="../images/lebron.png" alt="LeBron James" />
              </div>
              <h3>LeBron James</h3>
              <p>@king_james23</p>
              <button className="edit-btn">Edit</button>
            </div>

            <div className="user-card">
              <div className="avatar">
                <img src="../images/curry.png" alt="Stephen Curry" />
              </div>
              <h3>Stephen Curry</h3>
              <p>@stephencurry_30</p>
              <button className="edit-btn">Edit</button>
            </div>
          </div>
        </section>

        <footer className="footer">
          © 2025 IT 203 | Saint Joseph College
        </footer>
      </main>
    </div>
  );
}

export default User;
