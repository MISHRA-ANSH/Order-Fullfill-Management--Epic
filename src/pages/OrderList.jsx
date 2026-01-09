
import React, { useState } from 'react';
import { Search, Filter, Eye, Trash2, Package, ChevronLeft, ChevronRight } from 'lucide-react'; 
import { useOrders } from '../context/OrderContext'; 
import ViewOrder from './ViewOrder';
import './OrderList.css';
import toast from 'react-hot-toast';

const OrderList = () => {
  const { orders, deleteOrder, loading } = useOrders(); 
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrderId, setSelectedOrderId] = useState(null);


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 


  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this order?')) {
      deleteOrder(id);
      toast.success('Order deleted successfully');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Created': return 'badge-blue';
      case 'Confirmed': return 'badge-yellow';
      case 'Shipped': return 'badge-orange';
      case 'Delivered': return 'badge-green';
      default: return 'badge-gray';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Fetching 30+ Orders from API...</p>
      </div>
    );
  }

  if (selectedOrderId) {
    return (
      <ViewOrder 
        orderId={selectedOrderId}
        onBack={() => setSelectedOrderId(null)}
      />
    );
  }

  return (
    <div className="order-list-container">
      <div className="list-card">
        <div className="list-header">
          <div>
            <h2>Order Management</h2>
            <p>Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredOrders.length)} of {filteredOrders.length} orders</p>
          </div>
          <div className="header-actions">
            <div className="search-box">
              <Search size={18} className="search-icon"/>
              <input 
                type="text" 
                placeholder="Search ID or Customer..." 
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // Search pe page 1 pe bhejo
                }}
              />
            </div>
            <div className="filter-box">
              <Filter size={18} className="filter-icon"/>
              <select 
                value={statusFilter} 
                onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1); // Filter pe page 1 pe bhejo
                }}
              >
                <option value="All">All Status</option>
                <option value="Created">Created</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th> 
                <th>Customer Name</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-bold">{order.orderId}</td>
                    <td>
                      <div className="product-preview">
                        {order.items[0]?.image ? (
                          <img src={order.items[0].image} alt="Product" className="list-thumb" />
                        ) : (
                          <div className="no-img-thumb"><Package size={20}/></div>
                        )}
                        {order.items.length > 1 && (
                          <span className="more-items-badge">+{order.items.length - 1}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="customer-cell">
                        <div className="avatar-circle">{order.customerName.charAt(0).toUpperCase()}</div>
                        <div>
                          <span>{order.customerName}</span>
                          <small>{order.customerEmail}</small>
                        </div>
                      </div>
                    </td>
                    <td>{order.date}</td>
                    <td className="amount-cell">₹{order.totalAmount.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon view" onClick={() => setSelectedOrderId(order.id)}><Eye size={18}/></button>
                        <button className="btn-icon delete" onClick={() => handleDelete(order.id)}><Trash2 size={18}/></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="empty-state">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* --- Pagination Controls --- */}
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              className="page-btn" 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              <ChevronLeft size={18} /> Prev
            </button>
            
            <div className="page-numbers">
                {[...Array(totalPages)].map((_, i) => (
                    <button 
                        key={i} 
                        className={`num-btn ${currentPage === i + 1 ? 'active' : ''}`}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            <button 
              className="page-btn" 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderList;
















