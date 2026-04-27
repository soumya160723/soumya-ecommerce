import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const categories = [
    "Fashion",
    "Electronics",
    "Shoes",
    "Beauty",
  ];

  const stats = [
    { title: "10K+", sub: "Happy Customers" },
    { title: "100+", sub: "Premium Products" },
    { title: "24/7", sub: "Support" },
    { title: "4.9★", sub: "Top Rated" },
  ];

  return (
    <div style={{ background: "#f8f8f8" }}>
      {/* Hero */}
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "60px",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{ maxWidth: "560px" }}
        >
          <p
            style={{
              color: "#666",
              letterSpacing: "2px",
              marginBottom: "10px",
            }}
          >
            PREMIUM COLLECTION 2026
          </p>

          <h1
            style={{
              fontSize: "76px",
              lineHeight: "1.1",
              color: "#111",
              marginBottom: "20px",
            }}
          >
            Shop Smarter. <br />
            Live Better.
          </h1>

          <p
            style={{
              color: "#555",
              lineHeight: "1.8",
              marginBottom: "30px",
              fontSize: "18px",
            }}
          >
            Explore premium fashion, electronics,
            accessories and trending products with
            luxury shopping experience.
          </p>

          <Link to="/products">
            <button
              style={{
                padding: "15px 35px",
                background: "#111",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "17px",
                cursor: "pointer",
              }}
            >
              Explore Products
            </button>
          </Link>
        </motion.div>

        <motion.img
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt="hero"
          style={{
            width: "460px",
            borderRadius: "25px",
            boxShadow: "0 20px 45px rgba(0,0,0,0.15)",
          }}
        />
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          padding: "0 60px 60px",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "18px",
              textAlign: "center",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.08)",
            }}
          >
            <h1>{item.title}</h1>
            <p style={{ color: "#666" }}>
              {item.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div style={{ padding: "60px" }}>
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Shop By Category
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          {categories.map((item, index) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={index}
              style={{
                background: "white",
                padding: "35px",
                borderRadius: "18px",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "22px",
                boxShadow:
                  "0 10px 25px rgba(0,0,0,0.08)",
              }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Banner */}
      <div
        style={{
          margin: "0 60px 60px",
          background: "#111",
          color: "white",
          padding: "60px",
          borderRadius: "24px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "52px" }}>
          Mega Sale Up To 50% OFF
        </h1>

        <p
          style={{
            color: "#bbb",
            marginTop: "15px",
            marginBottom: "25px",
          }}
        >
          Limited time offers on selected premium collections.
        </p>

        <Link to="/products">
          <button
            style={{
              padding: "14px 30px",
              background: "white",
              color: "#111",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Shop Deals
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;