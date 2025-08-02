import React, { useEffect, useState } from "react";

function Orders({ onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch orders from backend on mount
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          setOrders(data);
        } else {
          console.error("❌ Failed to load orders:", data.message);
        }
      } catch (err) {
        console.error("❌ Error fetching orders:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleBackgroundClick = (e) => {
    if (e.target.id === "orders-overlay") {
      onClose();
    }
  };

  return (
    <div
      id="orders-overlay"
      onClick={handleBackgroundClick}
      style={styles.overlay}
    >
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>
          ❌
        </button>
        <h2 style={styles.heading}>Your Orders</h2>

        {loading ? (
          <p style={styles.infoText}>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p style={styles.infoText}>You have not placed any orders yet.</p>
        ) : (
          <div style={styles.orderList}>
            {orders.map((order, index) => (
              <div key={index} style={styles.orderCard}>
                <p>
                  <strong>Ordered Name:</strong> {order.shippingName}
                </p>
                <p>
                  <strong>Address:</strong> {order.shippingAddress}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}
                </p>
                <p><strong>Products:</strong></p>
                <ul>
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.name} - {item.quantity} × ₹{item.price}
                    </li>
                  ))}
                </ul>
                <p>
                  <strong>Total Price:</strong> ₹{order.totalPrice}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;

// ✅ Styles
const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "500px",
    maxHeight: "90vh",
    overflowY: "auto",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: 10,
    right: 15,
    background: "none",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "20px",
    textAlign: "center",
  },
  infoText: {
    textAlign: "center",
    color: "#666",
  },
  orderList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  orderCard: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  },
};
