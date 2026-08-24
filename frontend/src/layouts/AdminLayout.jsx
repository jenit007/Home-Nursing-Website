import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import { X } from 'lucide-react';

const AdminLayout = () => {
  const { admin, logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Mobile Drawer (Menu Overlay) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300" 
            onClick={() => setMobileMenuOpen(false)} 
          />
          {/* Drawer Body */}
          <div className="relative w-72 max-w-sm h-full flex flex-col shadow-2xl animate-in slide-in-from-left duration-250 z-10">
            {/* Close button inside mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors z-20 cursor-pointer"
              aria-label="Close Navigation"
            >
              <X className="h-5 w-5" />
            </button>
            <AdminSidebar 
              adminEmail={admin?.email} 
              onItemClick={() => setMobileMenuOpen(false)} 
              onLogout={handleLogout} 
            />
          </div>
        </div>
      )}

      {/* Desktop Sidebar (Persistent) */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col shrink-0 h-screen sticky top-0">
        <AdminSidebar 
          adminEmail={admin?.email} 
          onLogout={handleLogout} 
        />
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 min-h-screen">
        <AdminHeader 
          adminEmail={admin?.email} 
          onLogout={handleLogout} 
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} 
        />

        {/* Page content wrapper */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
