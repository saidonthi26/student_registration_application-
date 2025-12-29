import React, { useState } from "react";
import BASE_URL from "./api";
import Dashboard from "./Dashboard";
import Register from "./Register";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);


  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ store logged-in user
        setLoggedInUser(data.user);
        setMessage("");
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Server error");
    }
  };

  
if (loggedInUser) {
  return (
    <Dashboard
      user={loggedInUser}
      onLogout={() => setLoggedInUser(null)}
    />
  );
}


if (showRegister) {
  return <Register onBackToLogin={() => setShowRegister(false)} />;
}


  return (
  <div className="container">
    <div className="card">
      <h3>Student Course Registration</h3>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {message && (
        <p className={message.toLowerCase().includes("success") ? "success" : "error"}>
          {message}
        </p>
      )}

      <div className="link-text">
        New user?{" "}
        <button
          type="button"
          onClick={() => setShowRegister(true)}
        >
          Register Here
        </button>
      </div>
    </div>
  </div>
);

}

export default Login;
