import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Bell, User, LogOut, Menu } from 'lucide-react';
import { getUnreadNotificationCount } from '../services/notificationService';
import NotificationBadge from './NotificationBadge';

const AdminHeader = ({ adminEmail, onLogout, onMenuToggle }) => {
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setUnreadCount(getUnreadNotificationCount('admin'));
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, []);

  // Determine page title based on route path
  const getPageTitle = (pathname) => {
    if (pathname.startsWith('/admin/requests/')) return 'Request Details';
    
    switch (pathname) {
      case '/admin/dashboard':
        return 'Admin Dashboard';
      case '/admin/requests':
        return 'Service Requests';
      case '/admin/staff':
        return 'Staff Management';
      case '/admin/active-services':
        return 'Active Services';
      case '/admin/reports':
        return 'Operations Reports';
      case '/admin/notifications':
        return 'System Notifications';
      default:
        return 'System Administration Console';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 shadow-3xs">
      {/* Left: Menu button for mobile & Page Title */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuToggle}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 md:hidden transition-colors focus:outline-hidden cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-sm md:text-base font-bold text-slate-800 tracking-tight">
          {getPageTitle(location.pathname)}
        </h1>
      </div>

      {/* Right: Notifications, Admin Profile, Logout */}
      <div className="flex items-center space-x-3.5 text-xs font-semibold text-slate-600">
        {/* Notification Icon */}
        <Link 
          to="/admin/notifications" 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors relative cursor-pointer"
          title="System Notifications"
        >
          <Bell className="h-4.5 w-4.5" />
          <NotificationBadge count={unreadCount} />
        </Link>


        <div className="h-4 w-px bg-slate-200"></div>

        {/* Admin Profile */}
        <div className="flex items-center space-x-2.5">
          <div className="h-8 w-8 bg-blue-50 text-blue-700 border border-blue-100 rounded-full flex items-center justify-center font-black text-xs uppercase shadow-3xs">
            <User className="h-4.5 w-4.5" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Administrator</p>
            <p className="text-[11px] text-slate-700 font-bold mt-0.5 truncate max-w-[150px]" title={adminEmail}>
              {adminEmail || 'admin@homenursing.local'}
            </p>
          </div>
        </div>

        <div className="hidden sm:block h-4 w-px bg-slate-200"></div>

        {/* Header Sign Out Button */}
        <button
          onClick={onLogout}
          title="Sign Out Session"
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-slate-500 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50 border-none bg-transparent cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden md:inline font-bold">Sign Out</span>
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
