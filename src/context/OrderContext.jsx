import React, { createContext, useState, useEffect, useContext } from 'react';
import toast from "react-hot-toast";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);

  // ✅ 1. Audit Logs State (LocalStorage se load ho rahi hai)
  const [logs, setLogs] = useState(() => {
    const savedLogs = localStorage.getItem('auditLogs');
    return savedLogs ? JSON.parse(savedLogs) : [];
  });

  // ✅ 2. Add Log Function
  const addLog = (orderId, action, details) => {
    const newLog = {
      id: Date.now() + Math.random(),
      orderId: orderId || "SYSTEM",
      action: action, 
      details: details,
      timestamp: new Date().toLocaleString()
    };
    setLogs(prev => {
      const updated = [newLog, ...prev].slice(0, 100);
      localStorage.setItem('auditLogs', JSON.stringify(updated));
      return updated;
    });
  };

  const customerList = [
    { name: "James Smith", email: "JamesSmith@gmail.com" },
    { name: "Christopher Anderson", email: "ChristopherAnderson@gmail.com" },
    { name: "Ronald Clark", email: "RonaldClark@gmail.com" },
    { name: "Mary Wright", email: "MaryWright@gmail.com" },
    { name: "Lisa Mitchell", email: "LisaMitchell@gmail.com" },
    { name: "Michelle Johnson", email: "MichelleJohnson@gmail.com" },
    { name: "John Thomas", email: "JohnThomas@gmail.com" },
    { name: "Daniel Rodriguez", email: "DanielRodriguez@gmail.com" },
    { name: "Anthony Lopez", email: "AnthonyLopez@gmail.com" },
    { name: "Patricia Perez", email: "PatriciaPerez@gmail.com" },
    { name: "Nancy Williams", email: "NancyWilliams@hotmail.com" },
    { name: "Laura Jackson", email: "LauraJackson@hotmail.com" },
    { name: "Robert Lewis", email: "RobertLewis@hotmail.com" },
    { name: "Paul Hill", email: "PaulHill@hotmail.com" },
    { name: "Kevin Roberts", email: "KevinRoberts@hotmail.com" },
    { name: "Linda Jones", email: "LindaJones@hotmail.com" },
    { name: "Karen White", email: "KarenWhite@hotmail.com" },
    { name: "Sarah Lee", email: "SarahLee@hotmail.com" },
    { name: "Michael Scott", email: "MichaelScott@hotmail.com" },
    { name: "Mark Turner", email: "MarkTurner@hotmail.com" },
    { name: "Jason Brown", email: "JasonBrown@aol.com" },
    { name: "Barbara Harris", email: "BarbaraHarris@aol.com" },
    { name: "Betty Walker", email: "BettyWalker@aol.com" },
    { name: "Kimberly Green", email: "KimberlyGreen@aol.com" },
    { name: "William Phillips", email: "WilliamPhillips@aol.com" },
    { name: "Donald Davis", email: "DonaldDavis@aol.com" },
    { name: "Jeff Martin", email: "JeffMartin@aol.com" },
    { name: "Elizabeth Hall", email: "ElizabethHall@aol.com" },
    { name: "Helen Adams", email: "HelenAdams@aol.com" },
    { name: "Deborah Campbell", email: "DeborahCampbell@aol.com" }
  ];

  useEffect(() => {
    const loadInitialData = async () => {
      const savedOrders = localStorage.getItem('orders');
      const savedProducts = localStorage.getItem('inventory');
      
      try {
        const res = await fetch('https://dummyjson.com/products?limit=20'); // limit 20 for cleaner stock
        const data = await res.json();
        
        if (savedProducts) {
          setProducts(JSON.parse(savedProducts));
        } else {
          const initialProducts = data.products.map(p => ({
            id: p.id,
            title: p.title,
            price: p.price,
            thumbnail: p.thumbnail,
            stock: 20 
          }));
          setProducts(initialProducts);
          localStorage.setItem('inventory', JSON.stringify(initialProducts));
        }

        if (savedOrders && JSON.parse(savedOrders).length > 0) {
          setOrders(JSON.parse(savedOrders));
        } else {
          const initialOrders = customerList.slice(0, 10).map((cust, index) => {
            const product = data.products[index % data.products.length];
            return {
              id: Date.now() + index,
              orderId: `ORD-${1000 + index}`,
              customerName: cust.name,
              customerEmail: cust.email,
              date: "2024-03-20", 
              status: index % 4 === 0 ? 'Delivered' : 'Created',
              totalAmount: product.price,
              items: [{
                id: product.id,
                productName: product.title,
                price: product.price,
                quantity: 1,
                image: product.thumbnail
              }]
            };
          });
          setOrders(initialOrders);
        }
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('orders', JSON.stringify(orders));
      localStorage.setItem('inventory', JSON.stringify(products));
    }
  }, [orders, products, loading]);

  // ✅ 3. Add Order with Logging
  const addOrder = (newOrder) => {
    setOrders([newOrder, ...orders]);
    addLog(newOrder.orderId, 'ORDER_CREATED', `Order created for ${newOrder.customerName}`);
  };
  
  const deleteOrder = (id) => {
    const orderToCancel = orders.find(o => o.id === id);
    if (orderToCancel) {
      addLog(orderToCancel.orderId, 'ORDER_DELETED', `Order removed from system`);
      setOrders(prev => prev.filter(o => o.id !== id));
    }
  };

  // ✅ 4. Update Status with Logging
  const updateOrderStatus = (id, status) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    if (status === 'Confirmed') {
      const productInInv = products.find(p => p.title === order.items[0].productName);
      if (productInInv && productInInv.stock <= 0) {
        toast.error("Insufficient Stock!");
        return;
      }
      setProducts(prev => prev.map(p => 
        p.title === order.items[0].productName ? { ...p, stock: p.stock - 1 } : p
      ));
    }

    addLog(order.orderId, 'STATUS_UPDATED', `Status changed to ${status}`);
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const updateStock = (productId, amount) => {
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: Math.max(0, p.stock + amount) } : p
    ));
  };

  return (
    <OrderContext.Provider value={{ 
      orders, products, loading, logs, // ✅ logs yahan pass kar diye
      addOrder, deleteOrder, updateOrderStatus, updateStock 
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);

















