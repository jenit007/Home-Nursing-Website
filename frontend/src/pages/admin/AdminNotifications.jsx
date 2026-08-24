import React, { useState, useEffect } from 'react';
import { CheckCircle, Bell } from 'lucide-react';
import { 
  getNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead 
} from '../../services/notificationService';
import NotificationList from '../../components/NotificationList';
import NotificationEmptyState from '../../components/NotificationEmptyState';

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = () => {
    setNotifications(getNotifications('admin'));
  };

  useEffect(() => {
    loadNotifications();

    // Listen to changes (e.g. from storage event or other updates)
    window.addEventListener('storage', loadNotifications);
    return () => window.removeEventListener('storage', loadNotifications);
  }, []);

  const handleNotificationClick = (id) => {
    markNotificationAsRead(id);
    loadNotifications();
  };

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead('admin');
    loadNotifications();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Alerts</h2>
          <p className="text-xs text-slate-500 mt-0.5 font-semibold">Monitor system events, service requests, and staff updates.</p>
        </div>
        {notifications.some(n => !n.read) && (
          <button
            onClick={handleMarkAllRead}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 cursor-pointer transition-colors"
          >
            <CheckCircle className="h-3.5 w-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Content */}
      {notifications.length > 0 ? (
        <NotificationList
          notifications={notifications}
          onNotificationClick={handleNotificationClick}
        />
      ) : (
        <NotificationEmptyState 
          title="No alerts at this time"
          description="Everything is running smoothly! Any new service requests or assessment updates will appear here."
        />
      )}
    </div>
  );
};

export default AdminNotifications;
