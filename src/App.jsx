import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import { BeatLoader } from 'react-spinners';
import toast from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import API_BASE_URL from './config';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, token } = useAuth();

  // If already logged in, redirect to home
  if (token) {
    return <Navigate to="/home" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, { email, password });
      const { token: userToken, user } = response.data;

      login(user, userToken);
      toast.success('Successfully logged in!');

      navigate('/home', { replace: true });
    } catch (error) {
      console.error(error);
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <div className="bg-white/80 backdrop-blur-sm rounded-xl w-full max-w-sm p-6 shadow-xl border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
        
        {/* Logo - Smaller */}
        <div className="flex justify-center mb-3">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="h-16 w-16 object-cover rounded-full shadow-md"
          />
        </div>

        {/* Title - Smaller */}
        <h1 className="text-2xl font-extrabold text-center mb-5">
          <span className="text-blue-600">Santiago</span>{' '}
          <span className="text-gray-800">Bernabeu</span>
        </h1>

        <form className="space-y-4" onSubmit={handleLogin}>
          <h3 className="text-lg font-medium text-gray-800 text-center">
            <b>Karibu Tena!</b>
          </h3>

          <div>
            <label
              htmlFor="email"
              className="text-xs font-medium text-gray-700 block mb-1.5"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg 
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
              placeholder-gray-400 transition-all duration-200 hover:border-blue-300"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-xs font-medium text-gray-700 block mb-1.5"
            >
              Your password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg 
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10
                placeholder-gray-400 transition-all duration-200 hover:border-blue-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                disabled={loading}
                className="bg-white border border-gray-300 focus:ring-2 focus:ring-blue-200 h-3.5 w-3.5 rounded"
              />
              <label
                htmlFor="remember"
                className="ml-2 text-xs font-medium text-gray-700"
              >
                Remember me
              </label>
            </div>
            <Link
              to="/forgot-password"
              className="text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Loader - Smaller */}
          {loading && (
            <div className="flex justify-center py-1.5">
              <BeatLoader color="#3B82F6" size={8} />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-medium rounded-lg text-sm px-4 py-2.5 text-center transition-all duration-200
            ${loading
              ? 'bg-blue-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5'}`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Register Link - Smaller */}
        <p className="text-center text-xs text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
            Register here
          </Link>
        </p>

        <p className="text-center text-[10px] text-gray-500 mt-4">
          © {new Date().getFullYear()} Santiago Bernabeu RMS. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}