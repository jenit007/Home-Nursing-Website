import React from 'react';
import NotificationCard from './NotificationCard';

const NotificationList = ({ notifications, onNotificationClick }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
      {notifications.map((notif) => (
        <NotificationCard
          key={notif.id}
          notification={notif}
          onClick={onNotificationClick}
        />
      ))}
    </div>
  );
};

export default NotificationList;
