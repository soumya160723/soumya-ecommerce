import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { motion } from "framer-motion";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f8f8",
        padding: "40px",
      }}
    >
      <Link
        to="/products"
        style={{
          textDecoration: "none",
          color: "#111",
          fontWeight: "bold",
        }}
      >
        ← Back to Products
      </Link>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          gap: "60px",
          alignItems: "center",
          flexWrap: "wrap",
          background: "white",
          padding: "35px",
          borderRadius: "22px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
        }}
      >
        <motion.img
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          src={product.image}
          alt={product.title}
          style={{
            width: "320px",
            height: "320px",
            objectFit: "contain",
          }}
        />

        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{ flex: 1, minWidth: "300px" }}
        >
          <h1
            style={{
              fontSize: "38px",
              marginBottom: "15px",
              color: "#111",
            }}
          >
            {product.title}
          </h1>

          <h2
            style={{
              fontSize: "32px",
              marginBottom: "20px",
              color: "#000",
            }}
          >
            ₹ {product.price}
          </h2>

          <p
            style={{
              color: "#555",
              lineHeight: "1.8",
              marginBottom: "30px",
            }}
          >
            {product.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch(addToCart(product))}
            style={{
              background: "#000",
              color: "white",
              padding: "14px 30px",
              border: "none",
              borderRadius: "10px",
              fontSize: "17px",
              cursor: "pointer",
            }}
          >
            Add To Cart
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductDetails;