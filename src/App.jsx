import { useState } from "react";
import "./App.css";
import JournalApp from "./JournalApp";

function App() {
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [loggedIn, setLoggedIn] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "signup") {
      // later: call backend signup API
      alert("Sign Up clicked — later will connect to backend");
      console.log("SIGN UP DATA:", form);
      setMode("login");
    } else {
      // later: call backend login API
      alert("Login clicked — later will verify with backend");
      console.log("LOGIN DATA:", { email: form.email, password: form.password });

      const name = form.firstName || "Friend";
      setLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const isSignup = mode === "signup";

  // 🔹 Show Journal app after login
  if (loggedIn) {
    return <JournalApp userName={form.firstName || "Friend"} onLogout={handleLogout} />;
  }

  // 🔹 Otherwise show Login / Sign Up card
  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <div className="logo-box">
            <div className="logo-dot" />
          </div>
        </div>

        <div className="card-body">
          <h2 className="title">{isSignup ? "Sign Up" : "Login"}</h2>

          <form className="form" onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <div className="field">
                  <label className="field-label">First Name</label>
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    value={form.firstName}
                    onChange={handleChange("firstName")}
                    required
                  />
                </div>
                <div className="field">
                  <label className="field-label">Last Name</label>
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    value={form.lastName}
                    onChange={handleChange("lastName")}
                    required
                  />
                </div>
              </>
            )}

            <div className="field">
              <label className="field-label">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange("email")}
                required
              />
            </div>

            <div className="field">
              <label className="field-label">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange("password")}
                required
              />
            </div>

            {isSignup && (
              <div className="field">
                <label className="field-label">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange("confirmPassword")}
                  required
                />
              </div>
            )}

            <button type="submit" className="primary-btn">
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <p className="switch-text">
            {isSignup ? (
              <>
                Already registered?{" "}
                <button type="button" onClick={() => setMode("login")}>
                  Login
                </button>
              </>
            ) : (
              <>
                Don’t have an account?{" "}
                <button type="button" onClick={() => setMode("signup")}>
                  Sign Up
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;








