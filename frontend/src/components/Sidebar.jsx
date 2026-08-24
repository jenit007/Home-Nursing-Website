import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  LayoutDashboard, 
  ClipboardList, 
  Calendar, 
  Bell, 
  User, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

const Sidebar = ({ onItemClick }) => {
  const { user, logoutUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/user/dashboard', icon: LayoutDashboard },
    { name: 'Services', path: '/user/services', icon: ClipboardList },
    { name: 'My Requests', path: '/user/requests', icon: Calendar },
    { name: 'Notifications', path: '/user/notifications', icon: Bell },
    { name: 'Profile', path: '/user/profile', icon: User },
    { name: 'Support', path: '/user/support', icon: HelpCircle },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Branding Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-200 shrink-0">
        <Link to="/user/dashboard" className="flex items-center space-x-2">
          <div className="bg-teal-600 p-1.5 rounded-lg text-white">
            <Heart className="h-5 w-5 fill-white/20" />
          </div>
          <span className="font-semibold text-lg text-slate-800 tracking-tight">CareBahrain</span>
        </Link>
      </div>

      {/* Patient Portal User Banner */}
      <div className="p-4 mx-4 mt-6 bg-slate-50 rounded-2xl border border-slate-200/50">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Patient Portal</p>
        <p className="font-bold text-slate-800 truncate mt-0.5" title={user?.name}>
          {user?.name || 'Demo User'}
        </p>
        <div className="mt-2 flex items-center space-x-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[11px] font-semibold text-slate-500">Bahrain Resident</span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onItemClick}
              className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-teal-50 text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-teal-700' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Area */}
      <div className="p-4 border-t border-slate-200 mt-auto shrink-0">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-red-50 hover:border-red-100 hover:text-red-700 transition-all cursor-pointer"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
