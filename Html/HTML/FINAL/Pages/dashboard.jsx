import React from "react";
import "../css/dashboard.css";
import Header from "../Components/header";
import Footer from "../Components/footer";

function Dashboard() {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src="images/sjc-logo.png" alt="Logo" className="logo" />
          <h2>IT 203</h2>
        </div>
        <nav>
          <ul>
            <li>
              <a href="/dashboard" className="active">Dashboard</a>
            </li>
            <li>
              <a href="/users">Users</a>
            </li>
            <li>
              <button type="button" className="logout-btn">Logout</button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Header />

        <section className="content">
          <div className="content-header">
            <h1>User Accounts</h1>
            <button className="add-btn">Add</button>
          </div>

          <div className="search-container">
            <input type="text" className="search-input" placeholder="Search users..." />
            <button className="search-btn">Search</button>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default Dashboard;
