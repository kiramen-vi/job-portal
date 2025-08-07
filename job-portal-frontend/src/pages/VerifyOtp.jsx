import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedEmail = location.state?.email || localStorage.getItem('resetEmail');
    if (!storedEmail) {
      alert('No email found. Please go back and request a new OTP.');
      navigate('/forgot-password');
    } else {
      setEmail(storedEmail);
    }
  }, [location.state, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Sending request with:', { email, otp, newPassword });

    try {
      const res = await axios.post('http://localhost:5000/api/auth/reset-password', {
        email,
        otp,
        newPassword,
      });

      alert(res.data.message || 'Password reset successful!');
      localStorage.removeItem('resetEmail');
      navigate('/');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Invalid OTP or something went wrong';
      console.error('Reset Error:', errorMsg);
      alert(errorMsg);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
            🔑
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mt-4">Reset Password</h2>
          <p className="text-sm text-gray-500 mt-1">Enter the OTP sent to <span className="font-medium">{email}</span></p>
        </div>

       
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Reset Password
          </button>
        </form>
      </div>

      
      <footer className="mt-6 text-sm text-gray-600 text-center">
        © {new Date().getFullYear()} JobPortal. All rights reserved.
      </footer>
    </div>
  );
};

export default VerifyOtp;