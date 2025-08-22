import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-100 p-4 pt-20">
      <div className="relative w-full max-w-4xl h-[500px] bg-white shadow-2xl rounded-xl overflow-hidden flex">

        {/* Side Panel */}
        <div className="w-1/2 md:w-1/3 p-8 flex flex-col justify-center items-center z-10 
                       border-r-4 border-orange-500 transition-colors duration-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {isLogin ? 'New here?' : 'Welcome back!'}
          </h2>
          <p className="text-sm text-gray-500 mb-4 text-center">
            {isLogin ? 'Create your account to get started' : 'Login to your account'}
          </p>
          <button
            onClick={() => { setIsLogin(!isLogin); setShowForgot(false); }}
            className="text-white bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-full transition-colors duration-300 w-2/3"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>

        {/* Sliding Form Container */}
        <div className="relative w-1/2 md:w-2/3 overflow-hidden transition-all duration-500">

          {/* Login Form */}
          <div
            className={`absolute top-0 left-0 w-full h-full p-10 flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${
              isLogin && !showForgot ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Login</h2>
            <form className="w-full max-w-sm">
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 mb-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <div className="w-full flex justify-end mb-4">
                <button
                  type="button"
                  className="text-orange-500 text-sm hover:underline"
                  onClick={() => setShowForgot(true)}
                >
                  Forgot Password?
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition-colors duration-300 font-semibold"
              >
                Login
              </button>
              
              {/* Continue with Google */}
              <div className="mt-6 flex flex-col items-center">
                <p className="text-sm text-gray-500 mb-2">or</p>
                <button
                  type="button"
                  className="w-full flex items-center justify-center p-2 border border-gray-300 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors duration-300 font-semibold"
                >
                  <FcGoogle className="mr-2 text-xl" />
                  Continue with Google
                </button>
              </div>
            </form>
          </div>

          {/* Forgot Password Form */}
          <div
            className={`absolute top-0 left-0 w-full h-full p-10 flex flex-col justify-center items-center bg-white transition-transform duration-500 ease-in-out ${
              showForgot ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Reset Password</h2>
            <form className="w-full max-w-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition-colors duration-300 font-semibold mb-4"
              >
                Update Password
              </button>
              <button
                type="button"
                className="w-full text-orange-500 hover:underline text-sm"
                onClick={() => setShowForgot(false)}
              >
                Back to Login
              </button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div
            className={`absolute top-0 left-full w-full h-full p-10 flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${
              isLogin ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Sign Up</h2>
            <form className="w-full max-w-sm">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition-colors duration-300 font-semibold"
              >
                Sign Up
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
