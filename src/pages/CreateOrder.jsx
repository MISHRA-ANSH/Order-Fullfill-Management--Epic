import React, { useState } from 'react';
import { Plus, Trash2, Save, User, ShoppingBag, Upload, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { useOrders } from '../context/OrderContext';
import './CreateOrder.css';

const CreateOrder = () => {
  const { addOrder, products, updateStock } = useOrders(); 

  const [customer, setCustomer] = useState({ name: '', email: '' });
  const [items, setItems] = useState([
    { id: Date.now(), productId: null, productName: '', price: 0, quantity: 1, image: null, currentInventory: 0, showSuggestions: false }
  ]);

  const getSuggestions = (input) => {
    if (!input) return [];
    return products
      .filter(p => p.title.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 5);
  };

  const handleProductSearch = (id, value) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, productName: value, showSuggestions: true } : item
    ));
  };

  const selectProduct = (rowId, product) => {
    setItems(items.map(item =>
      item.id === rowId
        ? {
            ...item,
            productId: product.id, 
            productName: product.title,
            price: product.price,
            image: product.thumbnail,
            currentInventory: product.stock, 
            showSuggestions: false
          }
        : item
    ));
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleImageUpload = (id, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setItems(items.map(item =>
      item.id === id ? { ...item, image: imageUrl } : item
    ));
  };

  const addItem = () => {
    setItems([...items, {
      id: Date.now(),
      productId: null,
      productName: '',
      price: 0,
      quantity: 1,
      image: null,
      currentInventory: 0,
      showSuggestions: false
    }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const calculateTotal = () =>
    items.reduce((acc, item) => acc + (item.price * item.quantity || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    for (const item of items) {
      if (item.productId) {
        if (item.currentInventory <= 0) {
          toast.error(`${item.productName} is Out of Stock!`);
          return;
        }
        if (item.quantity > item.currentInventory) {
          toast.error(`${item.productName} only has ${item.currentInventory} left in stock!`);
          return;
        }
      }
    }

    if (!customer.name) {
      toast.error("Customer name required");
      return;
    }

    const newOrder = {
      id: Date.now(),
      orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customer.name,
      customerEmail: customer.email,
      items,
      totalAmount: calculateTotal(),
      status: 'Created',
      date: new Date().toISOString().split('T')[0]
    };

    addOrder(newOrder);
    
    items.forEach(item => {
      if (item.productId) {
        updateStock(item.productId, -item.quantity); 
      }
    });

    toast.success("Order Created ✅");

    setCustomer({ name: '', email: '' });
    setItems([{ id: Date.now(), productId: null, productName: '', price: 0, quantity: 1, image: null, currentInventory: 0, showSuggestions: false }]);
  };

  return (
    <div className="create-order-container">
      <div className="form-card">
        <div className="card-header-main">
          <h2>Create New Order</h2>
          <p>Fill in customer details and search products from inventory</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-section customer-grid">
            <div className="input-group">
              <label><User size={14}/> Customer Name</label>
              <input
                placeholder="Enter customer name"
                required
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input
                placeholder="customer@email.com"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-section">
            <div className="section-header">
              <h3><ShoppingBag size={18} /> Order Items</h3>
              <button type="button" className="add-row-btn" onClick={addItem}>
                <Plus size={16} /> Add Item
              </button>
            </div>

            <div className="table-wrapper">
              <table className="items-table">
                <thead>
                  <tr>
                    <th width="80">Image</th>
                    <th>Product Details</th>
                    <th width="120">Price</th>
                    <th width="100">Qty</th>
                    <th width="120">Total</th>
                    <th width="50"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id}>
                      <td>
                        {item.image ? (
                          <div className="img-preview-box">
                            <img src={item.image} alt="product" />
                          </div>
                        ) : (
                          <div className="upload-placeholder">
                            <input
                              type="file"
                              hidden
                              id={`img-${item.id}`}
                              onChange={(e) => handleImageUpload(item.id, e)}
                            />
                            <label htmlFor={`img-${item.id}`}>
                              <Upload size={16} />
                            </label>
                          </div>
                        )}
                      </td>

                      <td className="search-td">
                        <div className="search-input-wrapper">
                          <Search size={14} className="search-icon" />
                          <input
                            value={item.productName}
                            placeholder="Type to search..."
                            onChange={(e) => handleProductSearch(item.id, e.target.value)}
                          />
                        </div>

                        {item.showSuggestions && getSuggestions(item.productName).length > 0 && (
                          <div className="suggestions-dropdown">
                            {getSuggestions(item.productName).map(p => (
                              <div
                                key={p.id}
                                className="suggestion-item"
                                onClick={() => selectProduct(item.id, p)}
                              >
                                <img src={p.thumbnail} alt="" className="mini-thumb" />
                                <div className="suggest-info">
                                  <span className="title">{p.title}</span>
                                  <span className="price">₹{p.price} | Stock: {p.stock}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </td>

                      <td><div className="price-box">₹{item.price || 0}</div></td>
                      <td>
                        <input
                          type="number"
                          className="qty-input"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value))}
                        />
                      </td>
                      <td className="row-total">₹{(item.price * item.quantity).toLocaleString()}</td>
                      <td>
                        <button type="button" className="delete-row-btn" onClick={() => removeItem(item.id)}>
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="form-footer">
            <div className="total-display">
              <span>Grand Total</span>
              <h2>₹{calculateTotal().toLocaleString()}</h2>
            </div>
            <button type="submit" className="place-order-btn">
              <Save size={18} /> Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateOrder;