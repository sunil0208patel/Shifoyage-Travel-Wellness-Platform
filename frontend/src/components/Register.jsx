import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./LoginForAccount.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone) {
      newErrors.phone = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter 10 digit mobile number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agree) {
      newErrors.agree = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      // Mock API call
      setTimeout(() => {
        setLoading(false);
        console.log("Registration successful (Mock):", formData);
        alert("Registration successful! You can now login.");
        // Redirect to login or dashboard
      }, 1500);
    }
  };

  return (
    <div className="div1regi bg-[url('/Arow.png')] bg-cover">
      <div className="text-black w-xl div2regi rounded-2xl shadow-2xl p-8">
        <h1 className="text-xl font-semibold text-center text-white mb-2">
          Registration Form
        </h1>

        <p className="text-sm text-center text-white mb-6">
          Please fill all details correctly
        </p>

        <form className="formregi bg-blue-400" onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className={`input-style ${errors.name ? "input-error" : ""}`}
            value={formData.name}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className={`input-style ${errors.email ? "input-error" : ""}`}
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            className={`input-style ${errors.phone ? "input-error" : ""}`}
            value={formData.phone}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className={`input-style ${errors.password ? "input-error" : ""}`}
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}

          {/* Confirm Password */}
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className={`input-style ${
              errors.confirmPassword ? "input-error" : ""
            }`}
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}

          {/* Terms */}
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              disabled={loading}
            />
            <span>I agree to the Terms & Conditions</span>
          </div>
          {errors.agree && <span className="error-text">{errors.agree}</span>}

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-sm text-center text-blue-900">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-500 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
