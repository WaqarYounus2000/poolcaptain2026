"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setNotification({ type: "", message: "" });

    if (!form.email.trim() || !form.password.trim()) {
      setNotification({
        type: "error",
        message: "Please enter your email address and password.",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      console.log("LOGIN RESPONSE:", data);

      if (res.ok && data.success === true) {
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        setNotification({
          type: "success",
          message: data.message || "Login successful! Redirecting...",
        });

        setTimeout(() => {
          router.replace("/dashboard");
        }, 700);
      } else {
        setNotification({
          type: "error",
          message: data.message || "Invalid email address or password.",
        });

        setLoading(false);
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setNotification({
        type: "error",
        message: "Unable to connect to the server. Please try again.",
      });

      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (notification.message) {
      setNotification({ type: "", message: "" });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        {/* HEADER */}
        <div className="login-brand">
          <div className="login-brand-icon">PC</div>
          <span>POOL CAPTAIN</span>
        </div>

        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to access your management dashboard.</p>
        </div>

        {/* NOTIFICATION */}
        {notification.message && (
          <div
            className={`login-notification ${notification.type}`}
            role={notification.type === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            <span className="notification-icon">
              {notification.type === "success" ? "✓" : "!"}
            </span>

            <span>{notification.message}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleSubmit} className="login-form">

          <div className="login-field">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleInputChange}
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>

            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleInputChange}
                autoComplete="current-password"
                required
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="login-spinner"></span>
                Logging in...
              </>
            ) : (
              "Sign In"
            )}
          </button>

        </form>

        {/* FOOTER */}
        <div className="login-footer">
          <p>Secure Management Portal</p>
          <span>© {new Date().getFullYear()} Pool Captain. All rights reserved.</span>
        </div>

      </div>
    </div>
  );
}