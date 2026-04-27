import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
import { auth } from "../firebase";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  if (!auth.currentUser) {
    return <Navigate to="/login" />;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  const handlePayment = () => {
    toast.success("Payment Successful 🎉");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f8f8",
        padding: "50px",
      }}
    >
      <h1
        style={{
          fontSize: "46px",
          textAlign: "center",
          marginBottom: "35px",
          color: "#111",
        }}
      >
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div
          style={{
            background: "white",
            padding: "50px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
          }}
        >
          <h2>Your cart is empty</h2>
          <p style={{ color: "#666" }}>
            Add premium products to continue shopping.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "30px",
          }}
        >
          {/* Left Side Products */}
          <div>
            {cartItems.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "18px",
                  marginBottom: "18px",
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3>{item.title}</h3>
                  <p style={{ color: "#666" }}>
                    ₹ {item.price}
                  </p>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(index))}
                  style={{
                    background: "#111",
                    color: "white",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </motion.div>
            ))}
          </div>

          {/* Right Side Summary */}
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              height: "fit-content",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ marginBottom: "20px" }}>
              Order Summary
            </h2>

            <p style={{ marginBottom: "12px" }}>
              Items: {cartItems.length}
            </p>

            <h1
              style={{
                marginBottom: "20px",
                fontSize: "34px",
              }}
            >
              ₹ {total.toFixed(2)}
            </h1>

            <button
              onClick={handlePayment}
              style={{
                width: "100%",
                padding: "14px",
                background: "#111",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;