// client/src/App.jsx
import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import { getCurrentUser, logout } from "./api/authAPI";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch (error) {
        // Not logged in
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleSignupSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <header>
        <h1>Email Notification System</h1>
        {user && (
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </header>

      <main>
        {!user ? (
          isLogin ? (
            <LoginForm
              onLoginSuccess={handleLoginSuccess}
              onSwitchToSignup={() => setIsLogin(false)}
            />
          ) : (
            <SignupForm
              onSignupSuccess={handleSignupSuccess}
              onSwitchToLogin={() => setIsLogin(true)}
            />
          )
        ) : (
          <div className="welcome-container">
            <h2>Welcome, {user.name}!</h2>
            <p>You have successfully logged in.</p>
            <p>
              Check your email at <strong>{user.email}</strong> for the login
              notification.
            </p>
            <div className="success-message">
              <p>✅ Login successful! Email notification sent.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
