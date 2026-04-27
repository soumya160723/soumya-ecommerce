import { useState } from "react";
import { useSelector } from "react-redux";

function Admin() {
  const cartItems = useSelector((state) => state.cart.items);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  const addProduct = () => {
    if (!title || !price) return;

    const newProduct = {
      id: Date.now(),
      title,
      price,
    };

    setProducts([...products, newProduct]);
    setTitle("");
    setPrice("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#f8f8f8",
      }}
    >
      <h1
        style={{
          fontSize: "45px",
          marginBottom: "30px",
        }}
      >
        Admin Dashboard
      </h1>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
          }}
        >
          <h2>{products.length}</h2>
          <p>Total Added Products</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
          }}
        >
          <h2>{cartItems.length}</h2>
          <p>Cart Orders</p>
        </div>
      </div>

      {/* Add Product */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "18px",
          marginBottom: "30px",
        }}
      >
        <h2>Add Product</h2>

        <input
          placeholder="Product Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            marginBottom: "15px",
          }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={addProduct}
          style={{
            padding: "12px 22px",
            background: "#111",
            color: "white",
            border: "none",
            borderRadius: "10px",
          }}
        >
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "18px",
        }}
      >
        <h2>Recently Added</h2>

        {products.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            {item.title} - ₹ {item.price}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;