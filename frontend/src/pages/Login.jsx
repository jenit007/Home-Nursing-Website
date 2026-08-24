import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

const Login = () => {
  const { user, loginUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/user/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  
  // Get registration success message if exists
  const successMsg = sessionStorage.getItem('registerSuccessMsg');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!emailOrMobile.trim()) {
      setError('Please enter your Mobile Number or Email Address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    // Success! Log the user in and redirect
    loginUser(emailOrMobile.trim());
    sessionStorage.removeItem('registerSuccessMsg'); // clear the success msg once logged in
    navigate('/user/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-55 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo and Brand */}
        <div className="inline-flex items-center justify-center space-x-2 bg-white px-5 py-2.5 rounded-full shadow-xs border border-slate-100 mb-6">
          <div className="bg-teal-600 p-2 rounded-lg text-white">
            <Heart className="h-6 w-6 fill-white/20" />
          </div>
          <span className="font-bold text-2xl text-slate-800 tracking-tight">CareBahrain</span>
        </div>
        
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Home Nursing Care
        </h2>
        <p className="mt-2.5 text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
          Professional, compassionate healthcare and nursing services delivered directly to your doorstep in Bahrain.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-100/50 rounded-2xl border border-slate-100/80 sm:px-10">
          
          {/* Success Registration Banner */}
          {successMsg && (
            <div className="mb-5 bg-teal-50 border-l-4 border-teal-500 p-4 rounded-r-xl">
              <div className="flex">
                <div className="shrink-0">
                  <Heart className="h-5 w-5 text-teal-600" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-semibold text-teal-800">
                    {successMsg}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Validation Error Banner */}
          {error && (
            <div className="mb-5 bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl">
              <div className="flex">
                <div className="shrink-0">
                  <AlertCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-medium text-rose-800">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="identity" className="block text-sm font-semibold text-slate-700">
                Mobile Number or Email
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="identity"
                  name="identity"
                  type="text"
                  required
                  placeholder="e.g., +973 3900 0000 or email@domain.com"
                  value={emailOrMobile}
                  onChange={(e) => setEmailOrMobile(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-teal-600 hover:text-teal-500 transition-colors" onClick={(e) => e.preventDefault()}>
                    Forgot Password?
                  </a>
                </div>
              </div>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4.5 w-4.5 text-teal-600 focus:ring-teal-500 border-slate-300 rounded-md"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                  Remember Me
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all shadow-md shadow-teal-600/10 cursor-pointer"
              >
                <span>Log In</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-400">
                New to CareBahrain?
              </span>
            </div>

            <div className="mt-4">
              <Link
                to="/register"
                className="w-full flex justify-center py-2.5 px-4 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-colors text-center"
              >
                Create New Account
              </Link>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-slate-400 italic bg-slate-100/60 p-2.5 rounded-lg border border-slate-200/50">
            <strong>Local Demo Mode:</strong> Enter any non-empty email/mobile and password to enter the dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
