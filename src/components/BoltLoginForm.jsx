import React from 'react';
import { Disc3, Mail, Lock } from 'lucide-react';

const BoltLoginForm = ({ onSignInClick, onSignUpClick, email, setEmail, password, setPassword, loading }) => {
  return (
    <div className="w-full max-w-md" style={{ maxWidth: '720px', margin: '0 auto' }}>
      <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl shadow-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-br from-gray-700 to-gray-900 p-4 rounded-full mb-4 shadow-lg">
            <Disc3 className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">Nautica Labels</h1>

          <p className="text-gray-400 text-center text-sm leading-relaxed">
            Independent record company specializing in exclusive vinyl releases and premium merchandise.
            Discover unique sounds and collectible pressings.
          </p>
        </div>

        <form className="space-y-6" onSubmit={onSignInClick}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-500" />
              </div>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail && setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-500" />
              </div>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword && setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-950 border border-gray-800 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 mr-2 bg-gray-950 border-gray-700 rounded focus:ring-gray-600"
              />
              Remember me
            </label>
            <a href="#" className="text-gray-400 hover:text-white transition">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black hover:bg-red-700 hover:text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg hover:shadow-red-900/20 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Don't have an account?{' '}
            <a href="#" className="text-gray-300 hover:text-white font-medium transition"
              onClick={onSignUpClick}>
              Sign up
            </a>
          </p>
        </div>
      </div>

      <p className="text-center text-gray-600 text-xs mt-6">
        © 2024 Nautica Labels. All rights reserved.
      </p>
    </div>
  );
};

export default BoltLoginForm;

