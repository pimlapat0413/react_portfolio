import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 TCAS69 Portfolio
        </Link>
        
        <div className="nav-menu">
          <Link to="/" className="nav-link">
            เพิ่มข้อมูล
          </Link>
          <Link to="/students" className="nav-link">
            รายชื่อนักศึกษา
          </Link>
        </div>
      </div>
    </nav>
  );
};