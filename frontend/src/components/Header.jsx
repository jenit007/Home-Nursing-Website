import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, Bell, User, LogOut, Menu, X } from 'lucide-react';
import { getUnreadNotificationCount } from '../services/notificationService';
import NotificationBadge from './NotificationBadge';

const Header = ({ onMenuToggle, mobileMenuOpen }) => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setUnreadCount(getUnreadNotificationCount('user'));
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <header className="bg-white border-b border-slate-200 h-16 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-xs">
      {/* Brand logo & mobile menu toggle */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuToggle}
          className="text-slate-500 hover:text-slate-800 focus:outline-hidden md:hidden p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <div className="flex items-center space-x-2 md:hidden">
          <div className="bg-teal-600 p-1.5 rounded-lg text-white">
            <Heart className="h-5 w-5 fill-white/20" />
          </div>
          <span className="font-semibold text-base text-slate-800 tracking-tight">CareBahrain</span>
        </div>

        {/* Desktop Welcome */}
        <div className="hidden md:block">
          <p className="text-xs text-slate-400 font-medium">Home Nursing Portal</p>
          <h2 className="text-sm font-semibold text-slate-700 mt-0.5">
            Welcome back, <span className="text-slate-900 font-bold">{user?.name || 'Valued Patient'}</span>
          </h2>
        </div>
      </div>

      {/* Action items */}
      <div className="flex items-center space-x-3 md:space-x-4">
        {/* Notifications Icon with Badge */}
        <Link 
          to="/user/notifications"
          className="relative text-slate-500 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-xl transition-all cursor-pointer"
          title="Notifications"
        >
          <Bell className="h-5 w-5" />
          <NotificationBadge count={unreadCount} />
        </Link>


        {/* Profile Dropdown / Profile Initial */}
        <div className="relative">
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center space-x-2 p-1 rounded-xl hover:bg-slate-100 transition-all cursor-pointer focus:outline-hidden"
            title="Profile menu"
          >
            <div className="h-8 w-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs border border-teal-100">
              {getInitials(user?.name)}
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-slate-700 hover:text-slate-900 truncate max-w-[120px]">
              {user?.name?.split(' ')[0] || 'User'}
            </span>
          </button>

          {profileDropdownOpen && (
            <>
              {/* Backdrop to close click */}
              <div 
                className="fixed inset-0 z-30" 
                onClick={() => setProfileDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-40 animate-in fade-in-50 slide-in-from-top-2 duration-100">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase">Logged in as</p>
                  <p className="font-semibold text-slate-800 text-xs truncate mt-0.5">{user?.email || 'user@example.com'}</p>
                </div>
                <Link
                  to="/user/profile"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="flex items-center space-x-2 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <User className="h-4 w-4 text-slate-400" />
                  <span>My Profile</span>
                </Link>
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center space-x-2 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors text-left border-t border-slate-100 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Desktop Logout Button */}
        <button
          onClick={handleLogout}
          className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 hover:border-red-100 rounded-xl text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 transition-all cursor-pointer"
          title="Sign Out"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
