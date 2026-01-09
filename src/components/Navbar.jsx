import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Sun, Moon } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ activeTab }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-theme');
  };

  const getTitle = () => {
    const titles = {
      dashboard: 'System Overview',
      create: 'Create New Order',
      orders: 'Order Management',
      workflow: 'Order Status Workflow',
      inventory: 'Inventory Synchronization',
      audit: 'Audit & History Tracking'
    };
    return titles[activeTab] || 'Dashboard';
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h3 className="page-title">{getTitle()}</h3>
      </div>

      <div className="nav-center">
        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search Order ID or Customer..." 
            className="nav-search"
          />
        </div>
      </div>

      <div className="nav-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDarkMode ? <Sun size={20} color="#fbbf24" /> : <Moon size={20} color="#64748b" />}
        </button>

        <div className="nav-icon-wrapper">
          <Bell size={25} />
          <span className="notification-badge"></span>
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">
            <User size={20} />
          </div>
          <span className="user-name">Admin</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;