import React, { useState } from "react";
import { Clock, CheckCircle2, Package, Truck, Check, ArrowRight, Calendar, Eye, X, MapPin, Trash2, Edit } from 'lucide-react';
import { useOrders } from "../context/OrderContext";
import toast from "react-hot-toast";
import './Workflow.css';

const Workflow = () => {
  const { orders, updateOrderStatus, deleteOrder } = useOrders();
  const [activeBox, setActiveBox] = useState(null);
  const [showTracking, setShowTracking] = useState(null);

  const statusFlow = ['Created', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Created': return <Clock size={28} />;
      case 'Confirmed': return <CheckCircle2 size={28} />;
      case 'Packed': return <Package size={28} />;
      case 'Shipped': return <Truck size={28} />;
      case 'Delivered': return <Check size={28} />;
      default: return <Clock size={28} />;
    }
  };

  const getProgressWidth = (status) => {
    const index = statusFlow.indexOf(status);
    if (index === 0) return "5%"; 
    if (index <= 3) return "50%";
    if (index === 4) return "100%";
    return "0%";
  };

  const handleMoveStatus = (id, currentStatus) => {
    const currentIndex = statusFlow.indexOf(currentStatus);
    const nextStatus = statusFlow[currentIndex + 1];
    if (nextStatus) {
      updateOrderStatus(id, nextStatus);
      toast.success(`Order moved to ${nextStatus}`);
    }
  };

  const handleCancelOrder = (id) => {
    if(window.confirm("Are you sure you want to cancel this order?")) {
        deleteOrder(id);
        setShowTracking(null);
        toast.error("Order Cancelled");
    }
  };

  return (
    <div className="workflow-container">
      <div className="workflow-header-section">
        <h2>Order Dashboard</h2>
        <p>Manage updates, cancellations, and tracking stages.</p>
      </div>

      {/* PHASE 1: 5 BOXES */}
      <div className="status-grid-box-container">
        {statusFlow.map((status) => (
          <div 
            key={status} 
            className={`status-box-item ${activeBox === status ? 'active' : ''}`}
            onClick={() => setActiveBox(activeBox === status ? null : status)}
          >
            <div className="box-icon-wrapper">{getStatusIcon(status)}</div>
            <div className="box-text">
              <h4>{status}</h4>
              <span className="count-label">{orders.filter(o => o.status === status).length} Orders</span>
            </div>
          </div>
        ))}
      </div>

      {/* PHASE 2: MANAGE ORDERS FORM */}
      {activeBox && (
        <div className="details-form-area animate-fade-in">
          <div className="details-form-header">
            <h3>Orders: {activeBox}</h3>
            <button className="close-form-btn" onClick={() => setActiveBox(null)}>Close Form</button>
          </div>

          <div className="orders-form-stack">
            {orders.filter(o => o.status === activeBox).map((order) => (
              <div key={order.id} className="particular-order-form">
                <div className="form-row-top">
                  <span className="order-id-tag">{order.orderId}</span>
                  <div className="header-actions-right">
                      {/* UPDATE ONLY IN CREATED */}
                      {activeBox === 'Created' && (
                        <button className="edit-btn" title="Update Order"><Edit size={16}/></button>
                      )}
                      <span className="order-date-tag"><Calendar size={14}/> {order.date}</span>
                      <button className="track-eye-btn" onClick={() => setShowTracking(order)}><Eye size={18} /></button>
                  </div>
                </div>

                <div className="form-product-info">
                  <img src={order.items[0]?.image} alt="" className="mini-thumb" />
                  <div className="prod-details">
                    <h4 className="prod-name-display">{order.items[0]?.productName}</h4>
                    <p className="cust-name-sub">Customer: {order.customerName}</p>
                  </div>
                  {/* PARTIAL CANCELLATION (Delete Item logic if multiple items existed) */}
                  {activeBox === 'Created' && (
                    <button className="partial-cancel-btn" title="Remove Item"><Trash2 size={14}/></button>
                  )}
                  <div className="price-display">₹{order.totalAmount}</div>
                </div>

                <div className="form-footer-actions">
                  {activeBox !== 'Delivered' ? (
                    <button className="move-action-btn" onClick={() => handleMoveStatus(order.id, order.status)}>
                      Update to {statusFlow[statusFlow.indexOf(activeBox) + 1]} <ArrowRight size={16}/>
                    </button>
                  ) : (
                    <span className="success-badge">Order Delivered Successfully ✅</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 3: TRACKING MODAL */}
      {showTracking && (
        <div className="tracking-modal-overlay">
          <div className="tracking-card">
            <button className="close-tracking" onClick={() => setShowTracking(null)}><X size={20}/></button>
            <div className="tracking-header">
                <div>
                    <p>Order ID <strong>{showTracking.orderId}</strong></p>
                    <p>Placed On <strong>{showTracking.date}</strong></p>
                </div>
                <button className="view-details-link"></button>
            </div>

            <div className="tracking-product-info">
                <div className="text-side">
                    <h3>{showTracking.items[0].productName}</h3>
                    <p className="price">₹ {showTracking.totalAmount} <span>via (COD)</span></p>
                </div>
                <div className="image-side">
                    <img src={showTracking.items[0].image} alt="Product" />
                </div>
            </div>

            <div className="tracking-progress-container">
                <div className="progress-line">
                    <div className="line-fill" style={{ width: getProgressWidth(showTracking.status) }}></div>
                </div>
                <div className="progress-steps">
                    {['PLACED', 'SHIPPED', 'DELIVERED'].map((step, i) => (
                        <div key={step} className={`step ${
                            (i === 0 && statusFlow.indexOf(showTracking.status) >= 0) ||
                            (i === 1 && statusFlow.indexOf(showTracking.status) >= 3) ||
                            (i === 2 && statusFlow.indexOf(showTracking.status) >= 4) ? 'active' : ''
                        }`}>
                            <div className="dot">{i + 1}</div>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ✅ DYNAMIC FOOTER LOGIC */}
            <div className="tracking-footer">
                {showTracking.status === 'Delivered' ? (
                    <div className="final-success-msg">Order Delivered Successfully ✅</div>
                ) : (
                    <>
                        <span>Track</span>
                        {/* Cancel button only if not Shipped/Delivered */}
                        {statusFlow.indexOf(showTracking.status) < 3 && (
                            <span onClick={() => handleCancelOrder(showTracking.id)}>Cancel</span>
                        )}
                        <span>Pre-pay</span>
                        <span>•••</span>
                    </>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Workflow;