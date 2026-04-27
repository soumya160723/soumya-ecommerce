import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toast } from "react-toastify";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=100")
      .then((res) => setProducts(res.data.products))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "all",
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
    "laptops",
    "smartphones",
    "mens-shoes",
    "womens-shoes",
  ];

  const filteredProducts = products.filter((item) => {
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });

  if (loading) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        background: "#f8f8f8",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "clamp(32px,6vw,45px)",
        }}
      >
        Our Products
      </h1>

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "10px",
          border: "1px solid #ddd",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          marginBottom: "20px",
          paddingBottom: "5px",
        }}
      >
        {categories.map((item, index) => (
          <button
            key={index}
            onClick={() => setCategory(item)}
            style={{
              padding: "10px 14px",
              whiteSpace: "nowrap",
              border: "none",
              borderRadius: "8px",
              background:
                category === item ? "#111" : "white",
              color:
                category === item ? "white" : "#111",
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(170px,1fr))",
          gap: "15px",
        }}
      >
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{
                width: "100%",
                height: "130px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h4
              style={{
                marginTop: "10px",
                minHeight: "45px",
              }}
            >
              {item.title}
            </h4>

            <p>₹ {item.price}</p>

            <button
              onClick={() => {
                dispatch(addToCart(item));
                toast.success("Added");
              }}
              style={{
                width: "100%",
                padding: "10px",
                background: "#111",
                color: "white",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;