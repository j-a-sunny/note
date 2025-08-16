import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Registration = () => {
  const [formData, setFormData] = useState({ userName: '', email: '', password: '', confirmPassword: '', confirmPasswordError: '',errors:''});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRegister = (e)=>{
    e.preventDefault();
    if (!formData.userName || !formData.passw'confirmPassword{
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
          Register
        </h2>

        <form className="space-y-4">
          {/* Full Name */}
          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2">
            <FaUser className="text-gray-400 dark:text-gray-400 mr-2" />
            <input
              onChange={(e) => setFormData({ ...prev, userName: e.target.value })}
              type="text"
              placeholder="Full Name"
              className="w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2">
            <FaEnvelope className="text-gray-400 dark:text-gray-400 mr-2" />
            <input
              onChange={(e) => setFormData({ ...prev, email: e.target.value })}

              type="email"
              placeholder="Email Address"
              className="w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2">
            <FaLock className="text-gray-400 dark:text-gray-400 mr-2" />
            <input
              onChange={(e) => setFormData({ ...prev, password: e.target.value })}

              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="ml-2 text-gray-400 dark:text-gray-400"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2">
            <FaLock className="text-gray-400 dark:text-gray-400 mr-2" />
            <input
              onChange={(e) => setFormData({ ...prev, confirmPassword: e.target.value })}

              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full outline-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="ml-2 text-gray-400 dark:text-gray-400"
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 dark:bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
          Already have an account? <a href="#" className="text-blue-500 dark:text-blue-400">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Registration;
