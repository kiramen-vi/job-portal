import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import SignUpSignIn from './pages/SignUpSignIn';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import VerifyOtp from './pages/VerifyOtp';

import PrivateRoute from './components/PrivateRoute';
import PublicRoute from './components/PublicRoutes';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicRoute><SignUpSignIn /></PublicRoute>} />
        {/* <Route path="/signup" element={<PublicRoute><SignUpSignIn /></PublicRoute>} />
        <Route path="/signin" element={<PublicRoute><SignUpSignIn /></PublicRoute>} /> */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
        <Route path="/verify-otp" element={<PublicRoute><VerifyOtp /></PublicRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
