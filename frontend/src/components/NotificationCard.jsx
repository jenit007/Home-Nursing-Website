import React from 'react';
import { 
  Bell, 
  ClipboardList, 
  Search, 
  FileWarning, 
  Calendar, 
  CheckSquare, 
  UserCheck, 
  PlayCircle, 
  CheckCircle2, 
  XCircle,
  Eye
} from 'lucide-react';

/**
 * Maps notification titles or types to specific Lucide icons.
 */
const getNotificationIcon = (title) => {
  const t = (title || '').toLowerCase();
  
  if (t.includes('submitted') || t.includes('new service')) {
    return ClipboardList;
  }
  if (t.includes('under review')) {
    return Search;
  }
  if (t.includes('documents required') || t.includes('additional documents')) {
    return FileWarning;
  }
  if (t.includes('assessment scheduled')) {
    return Calendar;
  }
  if (t.includes('assessment completed')) {
    return CheckSquare;
  }
  if (t.includes('caregiver assigned') || t.includes('staff assigned')) {
    return UserCheck;
  }
  if (t.includes('service scheduled')) {
    return Calendar;
  }
  if (t.includes('service started') || t.includes('service active') || t.includes('active')) {
    return PlayCircle;
  }
  if (t.includes('completed')) {
    return CheckCircle2;
  }
  if (t.includes('cancelled') || t.includes('rejected')) {
    return XCircle;
  }
  return Bell;
};

/**
 * Formats ISO date string to a readable demo timestamp.
 */
const formatTime = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return isoString;
  }
};

const NotificationCard = ({ notification, onClick }) => {
  const { id, recipientRole, requestId, title, message, createdAt, read } = notification;
  const IconComponent = getNotificationIcon(title);

  // Role-based unread highlights (teal for user, blue for admin)
  const unreadClass = recipientRole === 'admin' 
    ? 'bg-blue-50/30 border-l-4 border-l-blue-600' 
    : 'bg-teal-50/20 border-l-4 border-l-teal-600';

  const unreadIconBg = recipientRole === 'admin'
    ? 'bg-blue-50 text-blue-700'
    : 'bg-teal-50 text-teal-700';

  const cardStyle = `p-4 md:p-5 flex items-start space-x-4 transition-colors hover:bg-slate-50 cursor-pointer ${
    !read ? unreadClass : 'border-l-4 border-l-transparent bg-white'
  }`;

  return (
    <div 
      onClick={() => onClick && onClick(id)}
      className={cardStyle}
    >
      <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${!read ? unreadIconBg : 'bg-slate-100 text-slate-400'}`}>
        <IconComponent className="h-4.5 w-4.5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between space-x-2">
          <h3 className={`text-xs md:text-sm font-bold truncate ${!read ? 'text-slate-900 font-extrabold' : 'text-slate-700 font-bold'}`}>
            {title}
          </h3>
          <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{formatTime(createdAt)}</span>
        </div>
        <p className="mt-1 text-xs text-slate-500 leading-relaxed font-semibold">
          {message}
        </p>
        {requestId && (
          <div className="mt-1.5 flex items-center space-x-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">
            <span>Request:</span>
            <span className="text-slate-500 font-extrabold">{requestId}</span>
          </div>
        )}
      </div>
      {!read && (
        <span className={`h-2 w-2 rounded-full shrink-0 mt-2 ${
          recipientRole === 'admin' ? 'bg-blue-600' : 'bg-teal-600'
        }`} />
      )}
    </div>
  );
};

export default NotificationCard;
