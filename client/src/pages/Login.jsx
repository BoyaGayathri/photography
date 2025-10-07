import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
 
  // Auto-dismiss notification after 5 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const res = await axios.post("http://localhost:5002/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("Login successful!");
      setForm({ email: "", password: "" });
      setTimeout(() => navigate("/admin/dashboard"), 2000); // Navigate after 2 seconds to show toast
    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials");
    }
  };

  // Close notification
  const closeNotification = () => {
    setMessage("");
    setError("");
  };

  return (
    <section className="min-h-screen bg-blue-50 py-16 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full mx-auto bg-white rounded-lg shadow-2xl p-8 border border-blue-200"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-6">
          Sign In to Your Account
        </h2>
       

        {/* Toast Notification */}
        <AnimatePresence>
          {(message || error) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`fixed top-6 right-6 max-w-md w-full p-5 rounded-xl shadow-2xl border-l-4 z-50 ${
                message
                  ? "bg-gradient-to-r from-blue-50 to-blue-100 border-blue-500 text-blue-900"
                  : "bg-gradient-to-r from-red-50 to-red-100 border-red-500 text-red-900"
              }`}
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {message ? (
                    <svg
                      className="w-7 h-7 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-7 h-7 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  )}
                  <span className="text-base font-semibold">{message || error}</span>
                </div>
                <button
                  onClick={closeNotification}
                  className="text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  aria-label="Close notification"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              {/* Progress Bar */}
              {(message || error) && (
                <motion.div
                  className="absolute bottom-0 left-0 h-1"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  style={{ backgroundColor: message ? "#3B82F6" : "#EF4444" }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              required
              aria-required="true"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              required
              aria-required="true"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 transition-all duration-300 font-semibold disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            Sign In
          </motion.button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-300"
          >
            Register
          </a>
        </p>
      </motion.div>
    </section>
  );
}  