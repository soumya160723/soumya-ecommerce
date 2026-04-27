function Footer() {
  return (
    <footer
      style={{
        background: "#111",
        color: "white",
        marginTop: "60px",
        padding: "50px 40px 25px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "30px",
          marginBottom: "30px",
        }}
      >
        <div>
          <h2 style={{ letterSpacing: "3px" }}>SOUMYA</h2>
          <p style={{ color: "#aaa", lineHeight: "1.8" }}>
            Premium shopping destination for fashion, electronics and lifestyle essentials.
          </p>
        </div>

        <div>
          <h3>Shop</h3>
          <p style={{ color: "#aaa" }}>Men</p>
          <p style={{ color: "#aaa" }}>Women</p>
          <p style={{ color: "#aaa" }}>Electronics</p>
        </div>

        <div>
          <h3>Support</h3>
          <p style={{ color: "#aaa" }}>Contact Us</p>
          <p style={{ color: "#aaa" }}>Returns</p>
          <p style={{ color: "#aaa" }}>FAQs</p>
        </div>

        <div>
          <h3>Follow</h3>
          <p style={{ color: "#aaa" }}>Instagram</p>
          <p style={{ color: "#aaa" }}>Facebook</p>
          <p style={{ color: "#aaa" }}>Twitter</p>
        </div>
      </div>

      <hr style={{ borderColor: "#333" }} />

      <p
        style={{
          textAlign: "center",
          color: "#777",
          marginTop: "20px",
          fontSize: "14px",
        }}
      >
        © 2026 SOUMYA STORE. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;