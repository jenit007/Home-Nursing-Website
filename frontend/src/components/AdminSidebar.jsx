import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  LayoutDashboard, 
  CalendarRange, 
  Users, 
  Activity, 
  BarChart3, 
  Bell, 
  LogOut 
} from 'lucide-react';

const AdminSidebar = ({ adminEmail, onItemClick, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Service Requests', path: '/admin/requests', icon: CalendarRange },
    { name: 'Staff', path: '/admin/staff', icon: Users },
    { name: 'Active Services', path: '/admin/active-services', icon: Activity },
    { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
    { name: 'Notifications', path: '/admin/notifications', icon: Bell },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      {/* Branding Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950/40 shrink-0">
        <Link to="/admin/dashboard" className="flex items-center space-x-2.5">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight leading-tight">CareBahrain</span>
            <span className="text-[9px] text-blue-400 font-bold uppercase tracking-wider">Admin Portal</span>
          </div>
        </Link>
      </div>

      {/* Control Panel Session Panel */}
      <div className="p-4 mx-4 mt-6 bg-slate-950/50 rounded-2xl border border-slate-800 shrink-0">
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Control Panel Session</p>
        <p className="text-xs font-bold text-slate-300 truncate mt-0.5" title={adminEmail}>
          {adminEmail || 'admin@homenursing.local'}
        </p>
        <div className="mt-2.5 flex items-center space-x-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wide">Secure Live Access</span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path === '/admin/requests' && location.pathname.startsWith('/admin/requests/')) ||
            (item.path === '/admin/active-services' && location.pathname.startsWith('/admin/active-services/'));
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onItemClick}
              className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sign Out Area */}
      <div className="p-4 border-t border-slate-800 shrink-0">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-2 px-4 py-2.5 bg-slate-800 hover:bg-red-950/30 border border-slate-800 hover:border-red-900 rounded-xl text-xs font-bold text-slate-300 hover:text-red-400 transition-all cursor-pointer"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
