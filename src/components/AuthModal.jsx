import React, { useState } from "react";
import { SiCoffeescript } from "react-icons/si";

const AuthModal = ({ isOpen, onClose, isLoginTab, onTabChange, onAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (!email || !password) {
      setError("Please fill all fields");
      setLoading(false);
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const endpoint = isLoginTab ? 'login' : 'register';
      const res = await fetch(`${API_URL}/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        if (isLoginTab) {
          // Login success
          onAuth({ email });
          onClose();
        } else {
          // Signup success - prompt login
          alert(data.message);
          onClose();
        }
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      setError('Backend not running? Check server.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-5">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] p-8 rounded-t-3xl text-center text-white">
          <SiCoffeescript size={40} />
          <h2 className="text-3xl font-bold mt-2">Coffee Shop</h2>
          <p className="text-sm opacity-90">{isLoginTab ? "Welcome Back" : "Join Us"}</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => onTabChange(true)}
            className={`flex-1 py-4 font-semibold rounded-tl-lg transition-all ${
              isLoginTab
                ? "bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] text-white shadow-md"
                : "text-gray-500 hover:text-[#AB6B2E]"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => onTabChange(false)}
            className={`flex-1 py-4 font-semibold rounded-tr-lg transition-all ${
              !isLoginTab
                ? "bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] text-white shadow-md"
                : "text-gray-500 hover:text-[#AB6B2E]"
            }`}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#AB6B2E] focus:border-transparent"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#AB6B2E] focus:border-transparent"
              required
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] text-white font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? 'Processing...' : (isLoginTab ? 'Login' : 'Signup')}
          </button>
        </form>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-full py-3 text-gray-500 hover:text-[#AB6B2E] transition-all border-t"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AuthModal;

