import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import API_BASE_URL from '../config';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('❌ Passwords do not match!');
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/register`, { name, email, password,password_confirmation: confirmPassword, });
      setMessage('✅ Registration successful!');
    } catch (error) {
      setMessage('❌ Registration failed');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-5">Create an Account</h2>

      <form onSubmit={handleRegister} className="space-y-3">
        <div className="flex items-center border border-brand-200 rounded-md px-3 py-2">
          <FaUser className="text-brand-500 mr-2" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center border border-brand-200 rounded-md px-3 py-2">
          <FaEnvelope className="text-brand-500 mr-2" />
          <input
            type="email"
            placeholder="Email"
            className="w-full outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center border border-brand-200 rounded-md px-3 py-2 relative">
          <FaLock className="text-brand-500 mr-2" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full outline-none pr-8"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center border border-brand-200 rounded-md px-3 py-2 relative">
          <FaLock className="text-brand-500 mr-2" />
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full outline-none pr-8"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {showConfirmPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-900 text-white py-2 rounded-md hover:bg-brand-500 transition"
        >
          Register
        </button>
      </form>

      {message && (
        <p className="text-center text-sm text-brand-900 mt-3">{message}</p>
      )}
    </div>
  );
}
