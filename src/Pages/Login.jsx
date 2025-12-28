import React, { useContext } from 'react'
import { Authcontext } from '../Authcontext';
import { Navigate, useNavigate } from 'react-router';

export const Login = () => {

  const { login, isAuthenticated } = useContext(Authcontext);
  const nav = useNavigate
  if (isAuthenticated) {
    return <Navigate to="/AllPosts" replace />;
  }
  const Handle = () => {
    login();
    nav("/AllPosts")  
   
    
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Sign in to your account
        </h2>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={Handle}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
