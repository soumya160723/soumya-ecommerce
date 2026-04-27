import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "white",
        borderBottom: "1px solid #eee",
        padding: "15px 20px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px",
      }}
    >
      <h2 style={{ letterSpacing: "2px" }}>SOUMYA</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          alignItems: "center",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>

        {auth.currentUser && (
          <button
            onClick={() => auth.signOut()}
            style={{
              padding: "8px 12px",
              border: "none",
              background: "#111",
              color: "white",
              borderRadius: "8px",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;