import { useState } from "react";

import {
  GoogleLogin,
  GoogleOAuthProvider,
} from "@react-oauth/google";

const CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID;

const API_URL = "http://localhost:8010";

function App() {
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id_token: credentialResponse.credential,
        }),
      });

      if (!response.ok) {
        throw new Error("Google token verification failed");
      }

      const data = await response.json();

      console.log("Backend response:", data);

      setUser(data.user);
    } catch (err) {
      console.error(err);
      setError("Login failed");
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!CLIENT_ID) {
    return (
      <div className="container">
        <div className="card">
          <h1>Configuration Error</h1>
          <p>VITE_GOOGLE_CLIENT_ID is missing.</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <div className="container">
        <div className="card">
          {!user ? (
            <>
              <h1>React OAuth</h1>
              <p>Client–Server Architecture</p>

              <div className="google-login">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError("Google Login Failed")}
                />
              </div>

              {error && <p className="error">{error}</p>}
            </>
          ) : (
            <>
              <h1>Welcome!</h1>

              {user.picture && (
                <img
                  src={user.picture}
                  alt="Profile"
                  className="avatar"
                />
              )}

              <div className="user-info">
                <p>
                  <strong>Name:</strong> {user.name}
                </p>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>Google ID:</strong> {user.id}
                </p>
              </div>

              <button
                className="logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
