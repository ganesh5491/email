// client/src/components/AuthDebug.jsx
import { useState } from "react";
import {
  getAuthToken,
  isAuthenticated,
  testProtectedRoute,
  getCurrentUser,
} from "../api/authAPI";

const AuthDebug = () => {
  const [debugInfo, setDebugInfo] = useState({});
  const [testResult, setTestResult] = useState("");

  const checkAuthStatus = async () => {
    const token = getAuthToken();

    setDebugInfo({
      hasToken: !!token,
      tokenLength: token ? token.length : 0,
      isAuthenticated: isAuthenticated(),
      token: token ? `${token.substring(0, 20)}...` : "None",
    });

    try {
      const result = await testProtectedRoute();
      setTestResult(`✅ Protected route test: ${result.message}`);
    } catch (error) {
      setTestResult(`❌ Protected route failed: ${error.message}`);
    }
  };

  return (
    <div
      style={{
        padding: "10px",
        background: "#f0f0f0",
        margin: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>Auth Debug</h3>
      <button onClick={checkAuthStatus}>Check Auth Status</button>

      <div style={{ marginTop: "10px" }}>
        <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
        <p>{testResult}</p>
      </div>
    </div>
  );
};

export default AuthDebug;
