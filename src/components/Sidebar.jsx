import React from "react";
import {
    LayoutDashboard ,PlusCircle,ShoppingCart,GitMerge,Box,
    History,LogOut
} from 'lucide-react';
import './sidebar.css';


const Sidebar =({ activeTab,setActiveTab,onLogout}) => {


     const menuItems =[
        {id:'dashboard',label:'Dashboard',icon: <LayoutDashboard size={20} />},
        {id:'create',label:'Create Order',icon: <PlusCircle size={20} />},
        {id:'orders',label:' Order List',icon: <ShoppingCart size={20} />},
        {id:'workflow',label:'Workflow',icon: <GitMerge size={20} />},
        {id:'inventory',label:'Inventory',icon: <Box size={20} />},
        {id:'audit',label:'Audit Logs',icon: <History size={20} />},
     ];
     return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="brand-logo">Epic Web Techno</h2>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div 
            key={item.id} 
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer" onClick={onLogout}>
        <div className="nav-item logout">
          <span className="nav-icon"><LogOut size={20} /></span>
          <span className="nav-label">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;