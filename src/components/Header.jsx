import React from 'react';
import './Header.css';

function Header({ userName }) {
  return (
    <header className="header">
      <div>
        <h1 className="header-title">
          Welcome {userName} to the <span className="codecraft">CodeCraft</span> Labs Intranet
        </h1>
        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#employee-management">Employee Management</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
