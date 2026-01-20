import React, { useState } from "react";
import "./LoginForAccount.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Mock login function
  const mockLogin = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const mockUser = {
            id: 1,
            name: "Demo User",
            email: email,
            token: "mock_jwt_token"
          };
          localStorage.setItem('demo_user', JSON.stringify(mockUser));
          resolve({ success: true, user: mockUser });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1500);
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setLoading(true);
      try {
        const result = await mockLogin(email, password);
        alert('Login successful! Redirecting...');
        navigate("/Dash");
      } catch (error) {
        alert("Login failed. Please check your credentials.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="fordive text-black bg-[url('/Arow.png')] bg-cover">
      <div className="formdiv">
        <form className="form" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <label className="formlable">Enter your username</label>
          <input
            type="email"
            className={`forminput ${errors.email ? "input-error" : ""}`}
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}

          <label className="formlable">Enter your password</label>
          <input
            type="password"
            className={`forminput ${errors.password ? "input-error" : ""}`}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}

          <input 
            type="submit" 
            className="forbtn" 
            value={loading ? "Logging in..." : "Login"}
            disabled={loading}
          />

          <p className="formp">
            <Link to="/register">Create new Account</Link>
            <Link to="/forgot">Forget password</Link>
          </p>

          <p className="form-footer">
            🔒 Demo Mode - Your information is secure & encrypted
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;