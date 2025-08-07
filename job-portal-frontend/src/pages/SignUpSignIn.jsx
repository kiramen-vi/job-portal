import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SignUpSignIn = () => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "jobseeker", 
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const { name, email, password, role } = formData;

    try {
      if (isSignUp) {
        await axios.post("http://localhost:5000/api/auth/register", {
          name,
          email,
          password,
          role,
        });
        alert("Registered successfully! You can now sign in.");
        setIsSignUp(false);
        setFormData({ name: "", email: "", password: "", role: "jobseeker" });
      } else {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          email,
          password,
        });

        if (res.data?.token) {
          localStorage.setItem("token", res.data.token);
          navigate("/profile");
        } else {
          setError("Login failed: No token received");
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setError(null);
    setFormData({ name: "", email: "", password: "", role: "jobseeker" });
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="w-[90%] max-w-6xl h-[85%] bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl flex overflow-hidden relative">
       
        <div className="w-1/2 bg-blue-600 text-white p-10 flex flex-col justify-center items-center relative z-10">
          <h1 className="text-4xl font-bold mb-4">
            {isSignUp ? "Welcome Back!" : "New Here?"}
          </h1>
          <p className="text-lg text-center max-w-sm mb-6">
            {isSignUp
              ? "To stay connected with us, please log in with your personal info."
              : "Sign up and find your dream job !"}
          </p>
          <button
            onClick={toggleMode}
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition"
            aria-label="Toggle Sign In/Sign Up"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </div>

        
        <div className="w-1/2 flex justify-center items-center bg-white relative z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={isSignUp ? "signup" : "signin"}
              initial={{ x: isSignUp ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isSignUp ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-[80%] bg-white/80 backdrop-blur-sm shadow-2xl rounded-xl p-10"
            >
              <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
                {isSignUp ? "Create Account" : "Welcome Back"}
              </h2>

              {error && (
                <p className="text-red-600 text-sm text-center mb-4">{error}</p>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
                {isSignUp && (
                  <>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
                      aria-label="Name"
                    />
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                      className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
                      aria-label="Role"
                    >
                      <option value="jobseeker">Job Seeker</option>
                      <option value="employer">Employer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </>
                )}
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
                  aria-label="Email"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
                  aria-label="Password"
                />

                {!isSignUp && (
                  <div className="text-right">
                    <button
                      type="button"
                      className="text-sm text-blue-600 hover:underline"
                      onClick={() => navigate("/forgot-password")}
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all shadow-md"
                >
                  {isSignUp ? "Sign Up" : "Sign In"}
                </button>
              </form>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SignUpSignIn;