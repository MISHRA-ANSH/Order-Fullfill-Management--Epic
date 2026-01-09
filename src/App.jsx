// import React, { useState, useEffect } from 'react'; // ✅ useEffect add kiya
// import Sidebar from './components/Sidebar';
// import Navbar from './components/Navbar';
// import LoginPage from './pages/LoginPage';
// import Dashboard from './pages/Dashboard'; 
// import CreateOrder from './pages/CreateOrder';
// import OrderList from './pages/OrderList';
// import Workflow from './pages/Workflow'; 
// import Inventory from './pages/Inventory';
// import { OrderProvider } from './context/OrderContext'; 
// import AuditLogs from './components/AuditLogs';
// import { Toaster } from "react-hot-toast";

// import './App.css'

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     return localStorage.getItem('isAuth') === 'true';
//   });
  
//   const [activeTab, setActiveTab] = useState(() => {
//     return localStorage.getItem('currentTab') || 'dashboard';
//   });

//   const [userEmail, setUserEmail] = useState(() => {
//     return localStorage.getItem('userEmail') || '';
//   });

//   useEffect(() => {
//     localStorage.setItem('isAuth', isAuthenticated);
//     localStorage.setItem('currentTab', activeTab);
//     localStorage.setItem('userEmail', userEmail);
//   }, [isAuthenticated, activeTab, userEmail]);

//   const handleLogin = (email) => {
//     setUserEmail(email);
//     setIsAuthenticated(true);
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setActiveTab('dashboard');
//     localStorage.clear(); 
//   };

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard': return <Dashboard />;
//       case 'create': return <CreateOrder />;
//       case 'orders': return <OrderList />;
//       case 'inventory': return <Inventory/>;
//       case 'workflow': return <Workflow />;
//       case 'audit': return <AuditLogs/>;
//       default: return <Dashboard />;
//     }
//   };

  
//   if (!isAuthenticated) {
//     return <LoginPage onLogin={handleLogin} />;
//   }

//   return (
//     <OrderProvider>
//       <div className="app-layout">
//         <Sidebar 
//           activeTab={activeTab} 
//           setActiveTab={setActiveTab} 
//           onLogout={handleLogout} 
//         />
        
//         <div className="main-area">
//           <Navbar activeTab={activeTab} userEmail={userEmail} />
//           <Toaster position="top-center" reverseOrder={false} />
          
//           <main className="content-viewport">
//             {renderContent()}
//           </main>
//         </div>
//       </div>
//     </OrderProvider>
//   );
// }

// export default App;
















import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard'; 
import CreateOrder from './pages/CreateOrder';
import OrderList from './pages/OrderList';
import Workflow from './pages/Workflow'; 
import Inventory from './pages/Inventory';
import { OrderProvider } from './context/OrderContext'; // ✅ Ensure path is correct
import AuditLogs from './components/AuditLogs';
import { Toaster } from "react-hot-toast";

import './App.css'

function App() {
  // Session bachane ke liye localStorage logic
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuth') === 'true';
  });
  
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('currentTab') || 'dashboard';
  });

  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('userEmail') || '';
  });

  useEffect(() => {
    localStorage.setItem('isAuth', isAuthenticated);
    localStorage.setItem('currentTab', activeTab);
    localStorage.setItem('userEmail', userEmail);
  }, [isAuthenticated, activeTab, userEmail]);

  const handleLogin = (email) => {
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
    localStorage.clear();
  };

  // ✅ Dashboard ko setActiveTab pass kiya taaki buttons kaam karein
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'create': 
        return <CreateOrder />;
      case 'orders': 
        return <OrderList />;
      case 'inventory': 
        return <Inventory />;
      case 'workflow': 
        return <Workflow />;
      case 'audit': 
        return <AuditLogs setActiveTab={setActiveTab} />;
      default: 
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <OrderProvider>
      <div className="app-layout">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onLogout={handleLogout} 
        />
        
        <div className="main-area">
          <Navbar activeTab={activeTab} userEmail={userEmail} />
          <Toaster position="top-center" reverseOrder={false} />
          
          <main className="content-viewport">
            {renderContent()}
          </main>
        </div>
      </div>
    </OrderProvider>
  );
}

export default App;