
// import React, { useEffect, useState } from 'react';
// import { ShoppingCart, Package, RefreshCcw, Clock, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
// import './Dashboard.css';

// const Dashboard = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const statuses = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

//   useEffect(() => {
//     fetch('https://dummyjson.com/products?limit=10')
//       .then((res) => res.json())
//       .then((data) => {
//         const formattedData = data.products.map((prod, index) => ({
//           ...prod,
//           orderStatus: statuses[index % statuses.length],
//           orderTime: `${Math.floor(Math.random() * 60)}m ago`
//         }));
//         setProducts(formattedData);
//         setLoading(false);
//       })
//       .catch(err => console.error("API Error:", err));
//   }, []);

//   if (loading) return <div className="hero">Loading Dashboard Data...</div>;

//   return (
//     <div className="dashboard-unique-view">
      
//       <div className="dash-container">
        
        
//         <div className="dash-row kpi-row">
//           <div className="card kpi blue">
//             <div className="kpi-icon-bg"><ShoppingCart size={22} /></div>
//             <div><p>Active Orders</p><h3>{products.length}</h3></div>
//           </div>
//           <div className="card kpi green">
//             <div className="kpi-icon-bg"><Package size={22} /></div>
//             <div><p>Total Stock</p><h3>{products.reduce((acc, p) => acc + p.stock, 0)}</h3></div>
//           </div>
//           <div className="card kpi orange">
//             <div className="kpi-icon-bg"><RefreshCcw size={22} /></div>
//             <div><p>Avg Rating</p><h3>4.8</h3></div>
//           </div>
//         </div>

       
//         <div className="card workflow-card">
//           <div className="card-header">
//             <h3 className="card-title">Order Fulfillment Cycle</h3>
//             <button className="view-more-btn">Refresh Stats <RefreshCcw size={14} /></button>
//           </div>
//           <div className="steps-container">
//             {statuses.map((status) => (
//               <React.Fragment key={status}>
//                 <div className="step-box">
//                   <span>{status}</span>
//                   <strong>{products.filter(p => p.orderStatus === status).length}</strong>
//                 </div>
//                 {status !== 'Delivered' && <div className="step-divider"></div>}
//               </React.Fragment>
//             ))}
//           </div>
//         </div>

        
//         <div className="dash-grid">
          
        
//           <div className="card table-card">
//             <div className="card-header">
//               <h3 className="card-title">Inventory Status</h3>
//               <button className="view-more-btn">Manage</button>
//             </div>
//             <table className="dash-table">
//               <thead>
//                 <tr><th>Product</th><th>Status</th><th>Stock</th></tr>
//               </thead>
//               <tbody>
//                 {products.slice(0, 5).map(product => (
//                   <tr key={product.id}>
//                     <td className="prod-name-cell">
//                       <img src={product.thumbnail} alt="" className="mini-thumb" />
//                       {product.title}
//                     </td>
//                     <td>
//                       <span className={`badge ${product.stock < 50 ? 'red' : 'green'}`}>
//                         {product.stock < 50 ? 'Low' : 'High'}
//                       </span>
//                     </td>
//                     <td><strong>{product.stock}</strong></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             <button className="footer-link-btn">View More Products</button>
//           </div>

//           {/* Activity Log */}
//           <div className="card log-card">
//             <div className="card-header">
//               <h3 className="card-title">Recent Activity Log</h3>
//             </div>
//             <div className="log-list">
//               {products.slice(0, 4).map(product => (
//                 <div className="log-item" key={product.id}>
//                   <div className={`log-icon-wrapper ${product.orderStatus === 'Delivered' ? 'green-bg' : 'blue-bg'}`}>
//                     {product.orderStatus === 'Delivered' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
//                   </div>
//                   <div className="log-content">
//                     <p>Order for <strong>{product.title}</strong> is <span className="text-blue">{product.orderStatus}</span></p>
//                     <span>{product.orderTime}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button className="view-all-logs">View Full Audit Trail</button>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
















// ✅ Sabse upar check karo imports sahi hain
import React, { useMemo, Fragment } from 'react'; 
import { ShoppingCart, Package, RefreshCcw, Clock, CheckCircle2 } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import './Dashboard.css';

const Dashboard = ({ setActiveTab }) => {
  const { orders, products, logs, loading } = useOrders();
  const statuses = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

  // Total Stock Calculation
  const totalStock = useMemo(() => {
    if (!products || products.length === 0) return 0;
    return products.reduce((acc, p) => {
      const stockValue = Number(p.stock) || 0; 
      return acc + stockValue;
    }, 0);
  }, [products]);

  const handleRefresh = () => {
    window.location.reload(); 
  };

  if (loading) return <div className="hero">Loading Dashboard Data...</div>;

  return (
    <div className="dashboard-unique-view">
      <div className="dash-container">
        
        <div className="dash-row kpi-row">
          <div className="card kpi blue">
            <div className="kpi-icon-bg"><ShoppingCart size={22} /></div>
            <div><p>Active Orders</p><h3>{orders?.length || 0}</h3></div>
          </div>

          <div className="card kpi green">
            <div className="kpi-icon-bg"><Package size={22} /></div>
            <div>
              <p>Total Stock</p>
              <h3>{totalStock}</h3>
            </div>
          </div>

          <div className="card kpi orange">
            <div className="kpi-icon-bg"><RefreshCcw size={22} /></div>
            <div><p>Avg Rating</p><h3>4.8</h3></div>
          </div>
        </div>

        {/* Workflow Cycle */}
        <div className="card workflow-card">
          <div className="card-header">
            <h3 className="card-title">Order Fulfillment Cycle</h3>
            <button className="view-more-btn" onClick={handleRefresh}>
              Refresh Stats <RefreshCcw size={14} />
            </button>
          </div>
          <div className="steps-container">
            {statuses.map((status) => (
              <Fragment key={status}>
                <div className="step-box">
                  <span>{status}</span>
                  <strong>{orders?.filter(o => o.status === status).length || 0}</strong>
                </div>
                {status !== 'Delivered' && <div className="step-divider"></div>}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="dash-grid">
          {/* Inventory Table */}
          <div className="card table-card">
            <div className="card-header">
              <h3 className="card-title">Inventory Status</h3>
              <button className="view-more-btn" onClick={() => setActiveTab('inventory')}>
                Manage
              </button>
            </div>
            <table className="dash-table">
              <thead>
                <tr><th>Product</th><th>Status</th><th>Stock</th></tr>
              </thead>
              <tbody>
                {products?.slice(0, 5).map(product => (
                  <tr key={product.id}>
                    <td className="prod-name-cell">
                      <img src={product.thumbnail} alt="" className="mini-thumb" />
                      {product.title}
                    </td>
                    <td>
                      <span className={`badge ${product.stock < 10 ? 'red' : 'green'}`}>
                        {product.stock < 10 ? 'Low' : 'High'}
                      </span>
                    </td>
                    <td><strong>{product.stock}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="footer-link-btn" onClick={() => setActiveTab('inventory')}>
              View More Products
            </button>
          </div>

          {/* Activity Log */}
          <div className="card log-card">
            <div className="card-header">
              <h3 className="card-title">Recent Activity Log</h3>
            </div>
            <div className="log-list">
              {logs?.slice(0, 4).map(log => (
                <div className="log-item" key={log.id}>
                  <div className={`log-icon-wrapper ${log.details.includes('Delivered') ? 'green-bg' : 'blue-bg'}`}>
                    {log.details.includes('Delivered') ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                  </div>
                  <div className="log-content">
                    <p><strong>{log.orderId}</strong>: {log.details}</p>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-logs" onClick={() => setActiveTab('audit')}>
              View Full Audit Trail
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;