// import React, { useState } from 'react';
// import { useOrders } from '../context/OrderContext';
// import { X, Hash, ChevronRight, Activity, CheckCircle2, Truck, FilePlus, Package, Clock } from 'lucide-react';
// import './AuditLogs.css';

// const AuditLogs = () => {
//   const { logs } = useOrders();
//   const [selectedOrder, setSelectedOrder] = useState(null);

//   const mainLogs = logs.filter(log => log.action === 'ORDER_CREATED');

//   const getIcon = (action, details) => {
//     if (action === 'ORDER_CREATED') return { icon: <FilePlus size={14} />, color: '#0ea5e9' };
//     if (details.includes('Confirmed')) return { icon: <CheckCircle2 size={14} />, color: '#10b981' };
//     if (details.includes('Shipped')) return { icon: <Truck size={14} />, color: '#f59e0b' };
//     if (details.includes('Delivered')) return { icon: <Package size={14} />, color: '#8b5cf6' };
//     return { icon: <Activity size={14} />, color: '#64748b' };
//   };

//   const openTimeline = (orderId) => {
//     const history = logs.filter(l => l.orderId === orderId);
//     setSelectedOrder({ id: orderId, history });
//   };

//   return (
//     <div className="audit-container">
//       <div className="audit-header">
//         <h2>Order Audit Logs</h2>
//         <p>Click on any card to view detailed lifecycle</p>
//       </div>
      
//       <div className="audit-grid">
//         {mainLogs.map((log) => (
//           <div key={log.id} className="audit-card" onClick={() => openTimeline(log.orderId)}>
//             <div className="card-top">
//               <span className="created-badge">ORDER CREATED</span>
//             </div>
//             <div className="card-body">
//               <p className="details-text">{log.details}</p>
//               <div className="meta-info">
//                 <span><Clock size={12} /> {log.timestamp.split(',')[0]}</span>
//                 <span>ID: {log.orderId}</span>
//               </div>
//             </div>
//             <div className="card-arrow">
//               <ChevronRight size={18} />
//             </div>
//           </div>
//         ))}
//       </div>

//       {selectedOrder && (
//         <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
//           <div className="timeline-modal" onClick={e => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3>Timeline: {selectedOrder.id}</h3>
//               <button onClick={() => setSelectedOrder(null)}><X size={20}/></button>
//             </div>
            
//             <div className="timeline-flow">
//               {selectedOrder.history.map((step, index) => {
//                 const config = getIcon(step.action, step.details);
//                 return (
//                   <div key={step.id} className="timeline-step">
//                     <div className="step-line"></div>
//                     <div className="step-dot" style={{ backgroundColor: config.color }}>
//                       {config.icon}
//                     </div>
//                     <div className="step-info">
//                       <span className="step-action" style={{ color: config.color }}>{step.action.replace('_', ' ')}</span>
//                       <p className="step-details">{step.details}</p>
//                       <time className="step-time">{step.timestamp}</time>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AuditLogs;




import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { X, ChevronRight, CheckCircle2, Truck, FilePlus, Package, Clock, Activity } from 'lucide-react';
import './AuditLogs.css';

const AuditLogs = () => {
  const { logs } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState(null);

  // ✅ Step 1: Logs ko safety ke saath pakdo
  const allLogs = logs || [];

  // ✅ Step 2: Icon choose karne ka dheet logic (Crash proof)
  const getIcon = (action, details) => {
    const act = (action || "").toUpperCase();
    const det = (details || "").toLowerCase();

    if (act.includes('CREATED')) return { icon: <FilePlus size={14} />, color: '#0ea5e9' };
    if (det.includes('confirmed')) return { icon: <CheckCircle2 size={14} />, color: '#10b981' };
    if (det.includes('shipped')) return { icon: <Truck size={14} />, color: '#f59e0b' };
    if (det.includes('delivered')) return { icon: <Package size={14} />, color: '#8b5cf6' };
    return { icon: <Activity size={14} />, color: '#64748b' };
  };

  return (
    <div className="audit-logs-page-wrapper">
      <div className="audit-header">
        <h2 className="audit-title">System Activity Logs</h2>
        <p className="audit-subtitle">Total Events Captured: {allLogs.length}</p>
      </div>
      
      <div className="audit-grid-layout">
        {/* ✅ Step 3: Agar logs hain toh saare dikhao, filter ka panga hi khatam */}
        {allLogs.length > 0 ? (
          allLogs.map((log) => (
            <div key={log.id} className="order-log-card" onClick={() => setSelectedOrder(log.orderId)}>
              <div className="card-top-row">
                <span className="order-created-badge">
                  {(log.action || "ACTIVITY").replace(/_/g, ' ')}
                </span>
              </div>
              <div className="card-content-area">
                <p className="order-details-text">{log.details}</p>
                <div className="order-meta-info">
                  <span><Clock size={12} /> {log.timestamp}</span>
                  <span>ID: {log.orderId}</span>
                </div>
              </div>
              <div className="card-arrow-icon">
                <ChevronRight size={18} />
              </div>
            </div>
          ))
        ) : (
          <div className="no-data-notice" style={{padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '12px', gridColumn: '1/-1'}}>
             <h3>Bhai, koi activity nahi mili!</h3>
             <p>Ek baar Order List mein jaakar kisi order ka status badlo ya naya order banao.</p>
          </div>
        )}
      </div>

      {/* Modal Timeline */}
      {selectedOrder && (
        <div className="audit-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="audit-modal-body" onClick={e => e.stopPropagation()}>
            <div className="modal-top-bar">
              <h3>History: {selectedOrder}</h3>
              <button className="modal-close-btn" onClick={() => setSelectedOrder(null)}><X size={20}/></button>
            </div>
            
            <div className="timeline-flow-box">
              {allLogs
                .filter(l => l.orderId === selectedOrder)
                .map((step, index, arr) => {
                  const config = getIcon(step.action, step.details);
                  return (
                    <div key={step.id} className="timeline-step-item">
                      {index !== arr.length - 1 && <div className="step-connector-line"></div>}
                      <div className="step-marker-dot" style={{ backgroundColor: config.color }}>
                        {config.icon}
                      </div>
                      <div className="step-text-content">
                        <span className="step-action-label" style={{ color: config.color }}>{step.action}</span>
                        <p className="step-main-msg">{step.details}</p>
                        <time className="step-time-stamp">{step.timestamp}</time>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditLogs;