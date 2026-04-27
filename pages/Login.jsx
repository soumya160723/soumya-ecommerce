import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Account created successfully");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Login successful");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    toast.info("Logged out");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#f5f5f5,#e8e8e8,#dcdcdc)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: "white",
          width: "420px",
          padding: "40px",
          borderRadius: "22px",
          boxShadow: "0 20px 45px rgba(0,0,0,0.12)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
          Welcome Back
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          Sign in to continue shopping
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "14px",
            background: "#111",
            color: "white",
            border: "none",
            borderRadius: "10px",
            marginBottom: "12px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <button
          onClick={signup}
          style={{
            width: "100%",
            padding: "14px",
            background: "#eee",
            border: "none",
            borderRadius: "10px",
            marginBottom: "12px",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "14px",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </motion.div>
    </div>
  );
}

export default Login;