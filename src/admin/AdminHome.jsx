import React from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

const AdminHome = () => {
  return (
    <div className="admin-container">

      
      <Link to="/" className="back-btn">← Back to Home</Link>

      <h1 className="admin-title">Admin Panel</h1>

      <div className="admin-grid">
        <Link to="/admin/add-project" className="admin-card">
          <h3>Add Project</h3>
        </Link>

        <Link to="/admin/add-client" className="admin-card">
          <h3>Add Client</h3>
        </Link>

        <Link to="/admin/contacts" className="admin-card">
          <h3>View Contact Forms</h3>
        </Link>

        <Link to="/admin/subscriptions" className="admin-card">
          <h3>View Subscriptions</h3>
        </Link>
      </div>
    </div>
  );
};

export default AdminHome;
