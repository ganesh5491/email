// client/src/components/LoginForm.jsx
import { useState, useEffect } from "react";
import { login, isAuthenticated } from "../api/authAPI";

const LoginForm = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    if (isAuthenticated()) {
      setError("You are already logged in. Redirecting...");
      // You might want to automatically fetch user data here
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await login(formData);
      onLoginSuccess(response.data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>

      {error && (
        <div className="error-message">
          {error}
          {error.includes("expired") && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{ marginLeft: "10px" }}
            >
              Refresh
            </button>
          )}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="Enter your password"
        />
      </div>

      <button type="submit" disabled={isLoading} className="auth-btn">
        {isLoading ? "Logging in..." : "Login"}
      </button>

      <p className="auth-switch">
        Don't have an account?{" "}
        <button type="button" onClick={onSwitchToSignup} className="link-btn">
          Sign up
        </button>
      </p>
    </form>
  );
};

export default LoginForm;
