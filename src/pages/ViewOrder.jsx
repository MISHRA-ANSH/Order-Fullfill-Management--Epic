import React from 'react';
import { ArrowLeft, User, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import toast from 'react-hot-toast'; 
import './ViewOrder.css';

const ViewOrder = ({ orderId, onBack }) => {
  // ✅ Context se function nikala
  const { orders, updateOrderStatus } = useOrders();

  const order = orders.find(o => o.id === orderId);

  if (!order) return <div className="card">Order Not Found!</div>;

  const statusFlow = ['Created', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];
  const currentIndex = statusFlow.indexOf(order.status);
  const nextStatus = statusFlow[currentIndex + 1];

  const handleStatusUpdate = () => {
    if (nextStatus) {
      updateOrderStatus(order.id, nextStatus); // Context function call
      toast.success(`Order ${nextStatus} successfully!`);
    } else {
      toast.error("Order is already Delivered!");
    }
  };

  return (
    <div className="view-order-form">
      <div className="view-header">
        <button className="back-link-btn" onClick={onBack}>
          <ArrowLeft size={18} /> Back to List
        </button>
        <div className="id-badge">Record ID: {order.orderId}</div>
      </div>

      <div className="form-content-wrapper">
        <div className="form-card-section">
          <h3 className="section-heading"><User size={18}/> Customer Profile</h3>
          <div className="form-read-only-grid">
            <div className="read-field">
              <label>Full Name</label>
              <div className="input-mimic">{order.customerName}</div>
            </div>
            <div className="read-field">
              <label>Order Status</label>
              <div className={`input-mimic status-text ${order.status.toLowerCase()}`}>
                {order.status}
              </div>
            </div>
          </div>
        </div>

        <div className="form-card-section">
          <h3 className="section-heading"><ShoppingBag size={18}/> Items Information</h3>
          <div className="order-items-stack">
            {order.items.map((item, idx) => (
              <div key={idx} className="order-item-detail-row">
                <div className="p-img-box">
                  <img src={item.image} alt="product" />
                </div>
                <div className="p-details">
                  <span className="p-title">{item.productName}</span>
                  <span className="p-subtext">Price: ₹{item.price} | Qty: {item.quantity}</span>
                </div>
                <div className="p-price-total">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-footer-actions">
           <div className="total-display">
              <p>Grand Total</p>
              <h2>₹{order.totalAmount.toLocaleString()}</h2>
           </div>
           
           {/* ✅ Update Button */}
           {nextStatus ? (
             <button className="workflow-btn" onClick={handleStatusUpdate}>
                Update to {nextStatus} <CheckCircle2 size={18} />
             </button>
           ) : (
             <div className="completed-tag">Order Completed ✅</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default ViewOrder;