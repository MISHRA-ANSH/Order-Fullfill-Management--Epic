import React from 'react';
import { useOrders } from '../context/OrderContext';
import { Plus, Minus, AlertTriangle, Package, Search } from 'lucide-react';
import './Inventory.css';

const Inventory = () => {
  const { products, updateStock } = useOrders();

  return (
    <div className="inventory-wrapper">
      <div className="inventory-header">
        <div className="header-left">
          <h2>Inventory Management</h2>
          <p>Monitor and sync your stock levels in real-time</p>
        </div>
        <div className="inventory-stats-mini">
          <div className="stat-pill">
            <Package size={16} /> Total: {products.length} Items
          </div>
          <div className="stat-pill low-stock">
            <AlertTriangle size={16} /> Low Stock: {products.filter(p =>p.stock < 10).length}
          </div>
        </div>
      </div>

      <div className="inventory-grid-standard">
        {products.map((product) => (
          <div key={product.id} className="inv-standard-card">
            <div className="card-img-container">
              <img src={product.thumbnail} alt={product.title} />
              {product.stock === 0 && <div className="out-overlay">OUT OF STOCK</div>}
            </div>
            
            <div className="inv-content">
              <h4 title={product.title}>{product.title}</h4>
              <div className="price-tag">₹{product.price.toLocaleString()}</div>
              
              <div className={`stock-indicator ${product.stock === 0 ? 'empty' : product.stock < 25 ? 'low' : 'full'}`}>
                <div className="indicator-label">
                  <span>Current Stock</span>
                  <strong>{product.stock} Units</strong>
                </div>
                <div className="progress-bar">
                    <div 
                        className="progress-fill" 
                        style={{ width: `${Math.min(product.stock * 2, 100)}%` }}
                    ></div>
                </div>
              </div>

              <div className="inv-actions">
                <button 
                  className="action-btn minus" 
                  onClick={() => updateStock(product.id, -1)}
                  disabled={product.stock === 0}
                >
                  <Minus size={16} /> -
                </button>
                <button 
                  className="action-btn add-bulk" 
                  onClick={() => updateStock(product.id, 1)}  
                >
                  <Plus size={14} /> Add 
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inventory;