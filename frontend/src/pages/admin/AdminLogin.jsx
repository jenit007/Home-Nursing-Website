import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
  const { admin, loginAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (admin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [admin, navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (email.trim() === 'admin@homenursing.local' && password === 'admin123') {
      loginAdmin();
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo and Brand */}
        <div className="inline-flex items-center justify-center space-x-2 bg-slate-800 px-5 py-2.5 rounded-full shadow-lg border border-slate-800 mb-6">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Shield className="h-6 w-6" />
          </div>
          <div className="text-left">
            <span className="font-bold text-xl text-white tracking-tight leading-none block">CareBahrain</span>
            <span className="text-[9px] text-blue-400 font-bold uppercase tracking-wider block mt-0.5">Admin Portal</span>
          </div>
        </div>
        
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          Admin Portal Access
        </h2>
        <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
          Authorized administrative personnel only. System logins and operations are audited.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800 py-8 px-4 shadow-2xl rounded-2xl border border-slate-800 sm:px-10">
          
          {/* Validation Error Banner */}
          {error && (
            <div className="mb-5 bg-rose-950/40 border-l-4 border-rose-600 p-4 rounded-r-xl">
              <div className="flex">
                <div className="shrink-0">
                  <AlertCircle className="h-5 w-5 text-rose-500" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-semibold text-rose-200">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Admin Email Address
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4.5 w-4.5 text-slate-500" />
                </div>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  required
                  placeholder="admin@homenursing.local"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 border border-slate-800 rounded-xl bg-slate-900 text-white placeholder-slate-600 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all hover:bg-slate-900/80"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Security Password
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4.5 w-4.5 text-slate-500" />
                </div>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 border border-slate-800 rounded-xl bg-slate-900 text-white placeholder-slate-600 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all hover:bg-slate-900/80"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-lg shadow-blue-900/30 cursor-pointer"
              >
                <span>Admin Login</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Home Navigation */}
        <div className="mt-6 text-center">
          <a
            href="/login"
            className="text-xs text-slate-400 hover:text-slate-300 font-medium transition-colors"
            onClick={(e) => {
              e.preventDefault();
              navigate('/login');
            }}
          >
            ← Back to Patient Portal Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
